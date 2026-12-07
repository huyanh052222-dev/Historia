import { createApp } from './app.js';

async function main() {
  const instance = await createApp();
  const { app, config, db } = instance;

  const server = app.listen(config.port, () => {
    console.log(
      `[vietnam-history-library-server] Listening on http://localhost:${config.port} (db=${db.dialect}, env=${config.nodeEnv})`
    );
  });

  const shutdown = async () => {
    server.close(async () => {
      await instance.close();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

main().catch((err) => {
  console.error('[vietnam-history-library-server] Failed to start:', err instanceof Error ? err.message : err);
  process.exit(1);
});
