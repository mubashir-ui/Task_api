import express from "express"
import note from "./routes/note_routes.js"
import health from "./routes/health_routes.js"

const app = express()

// converts json incoming data into javascript object so it can be available for req.body otherwise  req.body would be undifened 
app.use(express.json())

// health check 
app.use("/api/v1/health",health)

// crud 
app.use("/api/v1/note",note)

export default app