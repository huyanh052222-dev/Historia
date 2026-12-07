import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { Pool } from 'pg';

export type QueryParam = string | number | null | Uint8Array;

export interface QueryResult<T = Record<string, unknown>> {
  rows: T[];
  rowCount: number;
}

export interface DbClient {
  readonly dialect: 'postgres' | 'sqlite';
  query<T = Record<string, unknown>>(sql: string, params?: QueryParam[]): Promise<QueryResult<T>>;
  queryOne<T = Record<string, unknown>>(sql: string, params?: QueryParam[]): Promise<T | null>;
  execute(sql: string, params?: QueryParam[]): Promise<{ rowCount: number }>;
  execScript(sql: string): Promise<void>;
  transaction<T>(fn: (tx: DbClient) => Promise<T>): Promise<T>;
  close(): Promise<void>;
}

/**
 * Converts PostgreSQL-style positional parameters ($1, $2, ...) into SQLite `?`
 * placeholders while preserving parameter order and supporting repeated references.
 */
function convertPgParamsToSqlite(
  sql: string,
  params: QueryParam[]
): { sql: string; values: SQLInputValue[] } {
  const values: SQLInputValue[] = [];
  let inSingleQuote = false;
  let out = '';

  for (let i = 0; i < sql.length; i += 1) {
    const ch = sql[i];
    if (ch === "'") {
      out += ch;
      if (inSingleQuote && sql[i + 1] === "'") {
        out += "'";
        i += 1;
      } else {
        inSingleQuote = !inSingleQuote;
      }
      continue;
    }

    if (!inSingleQuote && ch === '$') {
      let j = i + 1;
      while (j < sql.length && sql[j] >= '0' && sql[j] <= '9') {
        j += 1;
      }
      if (j > i + 1) {
        const index = Number(sql.slice(i + 1, j)) - 1;
        if (index < 0 || index >= params.length) {
          throw new Error(`Missing SQL parameter $${index + 1}`);
        }
        out += '?';
        values.push(params[index] as SQLInputValue);
        i = j - 1;
        continue;
      }
    }

    out += ch;
  }

  return { sql: out, values };
}

class SqliteDbClient implements DbClient {
  readonly dialect = 'sqlite' as const;
  private readonly db: DatabaseSync;
  private inTx = false;

  constructor(filePath: string) {
    if (filePath !== ':memory:') {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
    }
    this.db = new DatabaseSync(filePath);
    this.db.exec('PRAGMA foreign_keys = ON;');
    if (filePath !== ':memory:') {
      this.db.exec('PRAGMA journal_mode = WAL;');
    }
    this.db.exec('PRAGMA busy_timeout = 5000;');
  }

  async query<T = Record<string, unknown>>(
    sql: string,
    params: QueryParam[] = []
  ): Promise<QueryResult<T>> {
    const { sql: sqliteSql, values } = convertPgParamsToSqlite(sql, params);
    const stmt = this.db.prepare(sqliteSql);
    const rows = stmt.all(...values) as T[];
    return { rows, rowCount: rows.length };
  }

  async queryOne<T = Record<string, unknown>>(
    sql: string,
    params: QueryParam[] = []
  ): Promise<T | null> {
    const { sql: sqliteSql, values } = convertPgParamsToSqlite(sql, params);
    const stmt = this.db.prepare(sqliteSql);
    const row = stmt.get(...values) as T | undefined;
    return row ?? null;
  }

  async execute(sql: string, params: QueryParam[] = []): Promise<{ rowCount: number }> {
    const { sql: sqliteSql, values } = convertPgParamsToSqlite(sql, params);
    const stmt = this.db.prepare(sqliteSql);
    const info = stmt.run(...values);
    return { rowCount: Number(info.changes ?? 0) };
  }

  async execScript(sql: string): Promise<void> {
    this.db.exec(sql);
  }

  async transaction<T>(fn: (tx: DbClient) => Promise<T>): Promise<T> {
    if (this.inTx) {
      return fn(this);
    }
    this.inTx = true;
    this.db.exec('BEGIN IMMEDIATE;');
    try {
      const result = await fn(this);
      this.db.exec('COMMIT;');
      return result;
    } catch (err) {
      try {
        this.db.exec('ROLLBACK;');
      } catch {
        // ignore rollback error
      }
      throw err;
    } finally {
      this.inTx = false;
    }
  }

  async close(): Promise<void> {
    this.db.close();
  }
}

class PostgresDbClient implements DbClient {
  readonly dialect = 'postgres' as const;
  private readonly pool: Pool;

  constructor(connectionString: string) {
    this.pool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
  }

  async query<T = Record<string, unknown>>(
    sql: string,
    params: QueryParam[] = []
  ): Promise<QueryResult<T>> {
    const res = await this.pool.query(sql, params);
    return { rows: res.rows as T[], rowCount: res.rowCount ?? res.rows.length };
  }

  async queryOne<T = Record<string, unknown>>(
    sql: string,
    params: QueryParam[] = []
  ): Promise<T | null> {
    const res = await this.pool.query(sql, params);
    return (res.rows[0] as T | undefined) ?? null;
  }

  async execute(sql: string, params: QueryParam[] = []): Promise<{ rowCount: number }> {
    const res = await this.pool.query(sql, params);
    return { rowCount: res.rowCount ?? 0 };
  }

  async execScript(sql: string): Promise<void> {
    await this.pool.query(sql);
  }

  async transaction<T>(fn: (tx: DbClient) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    const txWrapper: DbClient = {
      dialect: 'postgres',
      query: async <R = Record<string, unknown>>(sql: string, params: QueryParam[] = []) => {
        const res = await client.query(sql, params);
        return { rows: res.rows as R[], rowCount: res.rowCount ?? res.rows.length };
      },
      queryOne: async <R = Record<string, unknown>>(sql: string, params: QueryParam[] = []) => {
        const res = await client.query(sql, params);
        return (res.rows[0] as R | undefined) ?? null;
      },
      execute: async (sql: string, params: QueryParam[] = []) => {
        const res = await client.query(sql, params);
        return { rowCount: res.rowCount ?? 0 };
      },
      execScript: async (sql: string) => {
        await client.query(sql);
      },
      transaction: async <R>(inner: (innerTx: DbClient) => Promise<R>) => inner(txWrapper),
      close: async () => undefined,
    };

    try {
      await client.query('BEGIN');
      const result = await fn(txWrapper);
      await client.query('COMMIT');
      return result;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}

export function createDbClient(options: { databaseUrl?: string; sqlitePath: string }): DbClient {
  const url = options.databaseUrl?.trim() ?? '';
  if (url.startsWith('postgres://') || url.startsWith('postgresql://')) {
    return new PostgresDbClient(url);
  }
  return new SqliteDbClient(options.sqlitePath);
}
