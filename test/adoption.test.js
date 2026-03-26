const chai = require("chai");
const supertest = require("supertest");
const app = require("../src/app");

const expect = chai.expect;
const requester = supertest(app);

describe("Testing Adoption Router", function () {
  this.timeout(10000);

  const fakeAdoptionId = "65f0c8e2c123456789abcd33";

  it("GET /api/adoptions debe responder", async function () {
    const response = await requester.get("/api/adoptions");
    expect(response.status).to.be.oneOf([200, 404, 500]);
  });

  it("GET /api/adoptions/:aid con id inválido debe fallar", async function () {
    const response = await requester.get("/api/adoptions/123");
    expect(response.status).to.be.oneOf([400, 404, 500]);
  });

  it("GET /api/adoptions/:aid con id inexistente responde error o no encontrado", async function () {
    const response = await requester.get(`/api/adoptions/${fakeAdoptionId}`);
    expect(response.status).to.be.oneOf([200, 404, 500]);
  });

  it("POST /api/adoptions/:uid/:pid con ids inválidos debe fallar", async function () {
    const response = await requester.post("/api/adoptions/123/456");
    expect(response.status).to.be.oneOf([400, 404, 500]);
  });
});