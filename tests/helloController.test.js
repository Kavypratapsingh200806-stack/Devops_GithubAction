import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/app.js";

test("GET /hello should return hello message", async () => {

    const response = await request(app).get("/hello");

    assert.equal(response.status, 200);

    assert.equal(
        response.text,
        "Hello from Coder Army! Welcome back. How are You? i hope everything good"
    );
});

test("GET /bye should return bye message", async () => {

    const response = await request(app).get("/bye");

    assert.equal(response.status, 200);

    assert.equal(response.text, "Bye Bye!");
});

test("GET /hi should return hi message", async () => {

    const response = await request(app).get("/hi");

    assert.equal(response.status, 200);

    assert.equal(response.text, "I am saying Hi!");
});