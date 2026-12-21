import { Router } from "express"
import { healthController } from "../controllers/health.js"

const health = Router()

// health check route
health.get("/ok",healthController)


export default health


