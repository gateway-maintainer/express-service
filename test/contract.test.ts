import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../src/app.js";
import { contractCases } from "./contract.cases.js";

describe("contract", () => {
  it.each(contractCases)(
    "$name",
    async ({ method, path, expectedStatus, expectedBody }) => {
      const response = await request(process.env.TARGET_URL || app)[method.toLowerCase() as "get"](path);
      expect(response.status).toBe(expectedStatus);
      if (typeof expectedBody === "string") {
        expect(response.text).toBe(expectedBody);
      } else {
        expect(response.body).toEqual(expectedBody);
      }
    }
  );
});
