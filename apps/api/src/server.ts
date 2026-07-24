import { buildApp } from "./app.js";
import { env } from "./config/env.js";

const app = buildApp({
  logger: {
    level: env.LOG_LEVEL
  }
});

async function start(): Promise<void> {
  try {
    await app.listen({
      host: env.HOST,
      port: env.PORT
    });

    app.log.info(
      {
        environment: env.NODE_ENV,
        port: env.PORT
      },
      "HookHarbor API started"
    );
  } catch (error: unknown) {
    app.log.error({ error }, "Failed to start HookHarbor API");
    process.exit(1);
  }
}

void start();