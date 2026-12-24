import {Router} from "express";
import {validation,id_validation,update_validation,all_tasks_validation} from "../middlewares/validation_middleware.js";
import {createTask,findTask,updateTask,deleteTaskById,findAllTask} from "../controllers/note_controller.js"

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

// delete task route 
note.delete("/delete/:id",id_validation,deleteTaskById)

// find all tasks
note.get("/find",all_tasks_validation,findAllTask)

export default note
