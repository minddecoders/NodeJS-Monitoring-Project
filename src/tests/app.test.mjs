import request from "supertest";
import app from "../server.mjs";

describe("NodeJS Monitoring App Routes", () => {
  test("GET / returns 200 OK", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
  });

  test("GET /info returns 200 OK", async () => {
    const res = await request(app).get("/info");
    expect(res.statusCode).toBe(200);
  });

  test("GET /monitor returns 200 OK", async () => {
    const res = await request(app).get("/monitor");
    expect(res.statusCode).toBe(200);
  });

  test("GET /tools returns 200 OK", async () => {
    const res = await request(app).get("/tools");
    expect(res.statusCode).toBe(200);
  });

  test("GET /nonexistent returns 404", async () => {
    const res = await request(app).get("/nonexistent");
    expect(res.statusCode).toBe(404);
  });
});
