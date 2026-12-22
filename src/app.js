import express from "express"
import note from "./routes/note_routes.js"
import health from "./routes/health_routes.js"
import {error_handler} from "./middlewares/centralized_Error_handler.js"

const app = express()

const reached1 = (req,res,next) => {
    console.log("reached1 in route");
    next()
}

// converts json incoming data into javascript object so it can be available for req.body otherwise  req.body would be undifened 
app.use(express.json())

// health check 
app.use("/api/v1/health",health)

// crud 
app.use("/api/v1/note",note)


// all errors will be handled here 
app.use(error_handler)

export default app