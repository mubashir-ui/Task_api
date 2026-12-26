import "dotenv/config"
import { test, before, after, beforeEach, afterEach } from "node:test"
import dbConn from "../src/config/db.js"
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
let bulkCreating;
beforeEach(async () => {
    await Note.deleteMany({})
    bulkCreating = await Note.create([
        { "title": "hello1", "content": "hi how are you " },
        { "title": "hello2", "content": "hi how are you " },
        { "title": "hello3", "content": "hi how are you " },
        { "title": "hello4", "content": "hi how are you " }
    ])    
})

// creating test task
test("creating test Note task", async () => {
    const result = await supertest(app).post("/api/v1/note/create").send({
        "title": "creating note",
        "content": "creating test note for check"
    })
    assert.strictEqual(result.status, 201)
    assert.strictEqual(result.body.message, "successfully created")
    assert.strictEqual(result.body.result.title, "creating note")
    assert.strictEqual(result.body.result.content, "creating test note for check")

    // checking is really stored
    const stored = await Note.findOne({ "title": "creating note" })
    assert.notStrictEqual(stored, null)
    assert.strictEqual(stored.title, "creating note")
})


// retrieving test all tasks
test("retrieving all tasks", async () => {
    const retrieving = await supertest(app).get("/api/v1/note/find")


    assert.strictEqual(retrieving.status, 200)
    assert.strictEqual(Array.isArray(retrieving.body), true)
    assert.strictEqual(retrieving.body.length, 4)

    const checkingEvery = retrieving.body.every((note) => note.title && note.content) // checks is it true or not 
    
    assert.strictEqual(checkingEvery,true)


})

// retrieving test task by id
test("retrieving test task by id",async () => {
 
    const retriving = await supertest(app).get(`/api/v1/note/find/${bulkCreating[0]._id.toString()}`)
    
    assert.strictEqual(retriving.status,200)
    assert.strictEqual(bulkCreating[0]._id.toString(),retriving.body._id)
    assert.strictEqual(retriving.body.title, "hello1")
    assert.strictEqual(retriving.body.content, "hi how are you ")
})

afterEach(async () => await Note.deleteMany({})) // clearing db after test testing
after(async () => await mongoose.disconnect()) // disconnecting test db

