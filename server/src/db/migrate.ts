import fs from 'node:fs';
import path from 'node:path';
import { SERVER_ROOT_DIR } from '../config.js';
import type { DbClient } from './client.js';

export async function runMigrations(db: DbClient): Promise<string[]> {
  await db.execScript(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version TEXT PRIMARY KEY,
      applied_at TEXT NOT NULL
    );
  `);

  const migrationsDir = path.join(SERVER_ROOT_DIR, 'migrations');
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort((a, b) => a.localeCompare(b));

  const appliedResult = await db.query<{ version: string }>(
    'SELECT version FROM schema_migrations ORDER BY version ASC'
  );
  const appliedSet = new Set(appliedResult.rows.map((r) => r.version));
  const newlyApplied: string[] = [];

  for (const file of files) {
    if (appliedSet.has(file)) {
      continue;
    }
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    await db.transaction(async (tx) => {
      await tx.execScript(sql);
      await tx.execute(
        'INSERT INTO schema_migrations (version, applied_at) VALUES ($1, $2)',
        [file, new Date().toISOString()]
      );
    });
    newlyApplied.push(file);
  }

  return newlyApplied;
}
