import mongoose from "mongoose"

// validator for create controller
export const validation = (req, res, next) => {
    const { title, content } = req?.body ?? {}

    if (title === undefined) {
        throw new Error("title is missing")
    }
    if (content === undefined) {
        throw new Error("content is missing")
    }

    if (typeof (title) !== "string") {
        throw new Error("invalid title")
    }
    if (typeof (content) !== "string") {
        throw new Error("invalid content")
    }
    if (title.trim() === "" || content.trim() === "") {
        throw new Error("invalid field")
    }
    if (title.length > 100) {
        throw new Error("title exceded limit")
    }
    if (content.length > 1000) {
        throw new Error("content exceded limit")
    }
    req.title = title
    req.content = content
    next()


}

// validator for find by id controller
export const id_validation = (req, res, next) => {
    const id = req?.params?.id


    if (!id) {
        throw new Error("id doesn't exist")
    }

    if (!mongoose.isValidObjectId(id)) {
        throw new Error("invalid id")
    }
    next()
}

// validator for update controller
export const update_validation = (req, res, next) => {
    const id = req?.params?.id


    if (!id) {
        throw new Error("id doesn't exist")
    }

    const { title, content } = req?.body ?? {}

    if (title === undefined && content === undefined) {
        throw new Error("non field sent for update")
    }
    if (title !== undefined) {

        if (typeof (title) !== "string") {
            throw new Error("invalid title")
        }
        if (title.trim() === "") {
            throw new Error("invalid field")
        }
        if (title.length > 100) {
            throw new Error("title exceded limit")
        }
    }

    if (content !== undefined) {
        if (typeof (content) !== "string") {
            throw new Error("invalid content")
        }
        if (content.trim() === "") {
            throw new Error("invalid field")
        }
        if (content.length > 1000) {
            throw new Error("content exceded limit")
        }

    }
    next()
}

// validator for find all tasks controller
export const all_tasks_validation = (req, res, next) => {
    if (req.query.order) {
        if (req.query.order !== "desc" && req.query.order !== "asc") {
            throw new Error("invalid order")
        }
    }

    if (req.query.sort) {
        if (req.query.sort !== "createdAt" && req.query.sort !== "updatedAt") {            
            throw new Error("sort params are wrong")
        }
    }
    
    if (req.query.page) {
        if (req.query.page <= 0) {
            throw new Error("invalid request")
        }
    }

    if (req.query.limit) {
        if (req.query.limit <= 0) {
            throw new Error("invalid request")    
            
        }
        if (req.query.limit >15) {
              
            throw new Error("invalid request")    
        }
    }

    next()
}