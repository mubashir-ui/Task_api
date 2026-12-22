import {Router} from "express";
import {validation,find_validation} from "../middlewares/validation_middleware.js";
import {createTask,findTask} from "../controllers/note_controller.js"

const note = Router()
const reached = (req,res,next) => {
    console.log("reached in route");
    next()
}
// create task route
note.post("/create",validation,createTask)

// find task route
note.get("/find/:id",find_validation,findTask)

export default note
