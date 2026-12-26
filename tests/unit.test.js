import { describe, expect, it } from "vitest";
import { errorHandler } from "../middleware/errorHandler.js";

describe("errorHandler", () => {
  it("maps a Prisma unique-constraint error to 409", () => {
    const response = {
      statusCode: undefined,
      body: undefined,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.body = body;
        return this;
      },
    };

    errorHandler({ code: "P2002", message: "Unique constraint failed" }, {}, response);

    expect(response.statusCode).toBe(409);
    expect(response.body).toEqual({
      error: "A record with this value already exists.",
    });
  });
});