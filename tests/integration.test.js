import express from "express";
import request from "supertest";
import { afterAll, describe, expect, it } from "vitest";
import { prisma } from "../db.js";
import { errorHandler } from "../middleware/errorHandler.js";
import { notFoundHandler } from "../middleware/notFound.js";
import storyRouters from "../routers/storyRouters.js";

const app = express();
app.use(express.json());
app.use("/api/stories", storyRouters);
app.use(notFoundHandler);
app.use(errorHandler);

afterAll(async () => {
  await prisma.$disconnect();
});

describe("GET /api/stories", () => {
  it("returns a JSON array of stories", async () => {
    const response = await request(app).get("/api/stories");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});