import "dotenv/config" // this configure the env file automatically
import dbConn from "./config/db.js"//this is database connection
import app from "./app.js"

try {
    const listenOn = process.env.PORT || 6000

    // connecting db
    await dbConn()

    // listening on port
    app.listen(listenOn, () => {
        console.log("server started successfully")
    })

} catch (error) {
    console.log("server issue try again later",error);
    process.exit(1)
}
