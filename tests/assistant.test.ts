
import request from "supertest";
import app from "../server/app";

describe("Assistant API", () => {
  it("should return recommendation", async () => {
    const res = await request(app)
      .post("/api/assistant")
      .send({ location: "Gate A", crowdLevel: 90 });

    expect(res.statusCode).toBe(200);
  });

  it("should fail on invalid input", async () => {
    const res = await request(app)
      .post("/api/assistant")
      .send({});
    expect(res.statusCode).toBe(400);
  });
});
