import Fastify, {
  type FastifyError,
  type FastifyInstance,
  type FastifyServerOptions
} from "fastify";

import { healthRoutes } from "./routes/health.routes.js";

export function buildApp(
  options: FastifyServerOptions = {}
): FastifyInstance {
  const app = Fastify({
    logger: true,
    requestIdHeader: "x-request-id",
    ...options
  });

  app.register(healthRoutes);

  app.setNotFoundHandler(async (request, reply) => {
    return reply.status(404).send({
      error: {
        code: "ROUTE_NOT_FOUND",
        message: `Route ${request.method} ${request.url} was not found.`,
        requestId: request.id
      }
    });
  });

  app.setErrorHandler(
    async (error: FastifyError, request, reply) => {
      request.log.error(
        {
          err: error,
          requestId: request.id
        },
        "Unhandled request error"
      );

      const statusCode =
        error.statusCode !== undefined && error.statusCode >= 400
          ? error.statusCode
          : 500;

      return reply.status(statusCode).send({
        error: {
          code:
            statusCode === 500
              ? "INTERNAL_SERVER_ERROR"
              : "REQUEST_ERROR",
          message:
            statusCode === 500
              ? "An unexpected error occurred."
              : error.message,
          requestId: request.id
        }
      });
    }
  );

  return app;
}