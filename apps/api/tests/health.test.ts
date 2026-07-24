import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";

import { buildApp } from "../src/app.js";

describe("Health Route", () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = buildApp({
      logger: false
    });

    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should return a healthy response", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/health"
    });

    expect(response.statusCode).toBe(200);

    expect(response.json()).toMatchObject({
      status: "ok",
      service: "hookharbor-api"
    });
  });

  it("should return 404 for unknown routes", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/does-not-exist"
    });

    expect(response.statusCode).toBe(404);

    expect(response.json()).toMatchObject({
      error: {
        code: "ROUTE_NOT_FOUND"
      }
    });
  });
});