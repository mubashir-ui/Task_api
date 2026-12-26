import "dotenv/config" 
import {test,before,after, beforeEach, afterEach} from "node:test"
import  dbConn from "../src/config/db.js"
import mongoose from "mongoose"
import Note from "../src/models/note_model.js"
import supertest from "supertest"
import app from "../src/app.js"
import assert from "node:assert"

// connecting test DB 
before(async () => {
    const mongoDb = process.env.MONGO_TEST_URI
    if (!mongoDb) {
        throw new Error("invalid credentials")
    }
    await dbConn(mongoDb)
    // safety check for wrong db
    if (mongoose.connection.name !== "task_api_test") {
        throw new Error("wrong test db connected")
    }
})
beforeEach(async () => await Note.deleteMany({})) // clearing db before test testing

test("creating test Note task", async () => {

    const result = await supertest(app).post("/api/v1/note/create").send({
        "title":"creating note",
        "content":"creating test note for check"
    })
    assert.strictEqual(result.status,201)
    assert.strictEqual(result.body.message,"successfully created")
    assert.strictEqual(result.body.result.title,"creating note")
    assert.strictEqual(result.body.result.content,"creating test note for check")

    // checking is really stored
    const stored = await Note.findOne({"title":"creating note"})
    assert.notStrictEqual(stored,null)
    assert.strictEqual(stored.title,"creating note")
})

afterEach(async () => await Note.deleteMany({})) // clearing db after test testing

after( async () => await mongoose.disconnect()) // disconnecting test db

