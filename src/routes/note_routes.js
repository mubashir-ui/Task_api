import { Router } from "express";
import { validation } from "../middlewares/validation_middleware.js";

const note = Router()

// create task route
note.post("/create",validation)

export default note
