export const error_handler = (error, req, res, next) => {

    if (error.message === "title is missing") {
        return res.status(400).json({ message: "fill title field" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "content is missing") {
        return res.status(400).json({ message: "fill content field" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "title is missing") {
        return res.status(400).json({ message: "invalid title type" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "content is missing") {
        return res.status(400).json({ message: "invalid content type" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "title exceded limit") {
        return res.status(422).json({ message: "title exceded limit" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "content exceded limit") {
        return res.status(422).json({ message: "content exceded limit" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "error from db") {
        return res.status(500).json({ message: "server issue" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "id doesn't exist") {
        return res.status(400).json({ message: "provide id" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "invalid id") {
        return res.status(400).json({ message: "invalid id" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "this task_id doesn't exist") {
        return res.status(404).json({ message: "task doesn't exist" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "non field sent for update") {
        return res.status(400).json({ message: "invalid request" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "invalid title") {
        return res.status(400).json({ message: "invalid title" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "invalid content") {
        return res.status(400).json({ message: "invalid content" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "invalid field") {
        return res.status(400).json({ message: "invalid field" })
    }
    ////////////////////////////////////////////////////
    if (error.message === "invalid order") {
        return res.status(400).json({message:"invalid request"})
    }
    ////////////////////////////////////////////////////
    if (error.message === "invalid order" || error.message === "sort params are wrong") {
        return res.status(400).json({message:"invalid request"})
    }
}