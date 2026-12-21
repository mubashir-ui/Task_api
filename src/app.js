import express from "express"
import { healthController } from "./controllers/health.js"

const app = express()

// health check up route
app.get("/api/v1/health",healthController)


export default app