import {Router} from "express";
import {validation,id_validation,update_validation} from "../middlewares/validation_middleware.js";
import {createTask,findTask,updateTask} from "../controllers/note_controller.js"

const note = Router()
const reached = (req,res,next) => {
    console.log("reached in route");
    next()
}
// create task route
note.post("/create",validation,createTask)

// find task route
note.get("/find/:id",id_validation,findTask)

// update task route
note.patch("/update/:id",update_validation,updateTask)

export default note
