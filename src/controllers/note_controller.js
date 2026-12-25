import Note from "../models/note_model.js"

// create controller 
export const createTask = async (req, res) => {

    const title = req.title
    const content = req.content

    try {
        const create = await Note.create({
            title: title,
            content: content
        })
        const result = {
            title: create.title,
            content: create.content,
            created_at: create.createdAt
        }
        return res.status(201).json({
            message: "successfully created",
            result
        })
    } catch (error) {
        console.log("error from create note controller:", error);
        throw new Error("error from db")

    }
}

// find by id task controller 
export const findTask = async (req, res) => {
    try {
        const find = await Note.findById({ _id: req.params.id })
        return res.status(200).json(find)
    } catch (error) {
        console.log("error from findTask controller:", error);
        throw new Error("error from db")
    }
}

// update  controller
export const updateTask = async (req, res) => {
    let id = req.params.id
    try {
        const object = {
            title: req.body.title,
            content: req.body.content
        }
        const result = await Note.findByIdAndUpdate(id,
            object,
            {
                runValidators: true, // this validates the incoming data according to schema
                new: true // returns new updated document instead of old
            })
        if (result === null) {
            throw result
        }
        const returnObject = {
            title: result.title,
            content: result.content,
            updated_at: result.updatedAt
        }
        return res.status(200).json({
            message: "updated succussfully",
            returnObject
        })
    } catch (error) {
        if (error === null) {
            throw new Error("this task_id doesn't exist")
        }
        console.log("error from update note controller:", error);
        throw new Error("error from db")
    }
}

// delete by id controller
export const deleteTaskById = async (req, res) => {
    let id = req.params.id
    try {
        const result = await Note.findByIdAndDelete(id)
        if (result === null) {
            throw result
        }
        return res.status(200).json({ message: "deleted succussfully" })
    } catch (error) {
        if (error === null) {
            throw new Error("this task_id doesn't exist")
        }
        console.log("error from delete note controller:", error);
        throw new Error("error from db")
    }

}

// find all tasks 
export const findAllTask = async (req, res) => {
    try {
    let filter = {}    
    const page = Number(req?.query?.page) || 1
    const limit = Number(req?.query?.limit) || 10
    const skip = (page -1) * limit

        let ordered;
        if (req.query.order) {
            if (req.query.order === "desc") {
                ordered = -1
            }
            if (req.query.order === "asc") {
                ordered = 1
            }
        }
        
        const sorted = req.query.sort ?? "createdAt" // why i use quotaion marks on createdAt otherwise javascript will consider it vairable
        const order = ordered ?? -1
        if (req.query.title) {
            filter.title = req.query.title
        }

        const result = await Note.find(filter)
                            .select("-__v")
                            .sort({ [sorted]: order })
                            .skip(skip)
                            .limit(limit)
                            
        return res.status(200).json(result)

    } catch (error) {
        console.log("error from find all controller:", error);
        throw new Error("error from db")
    }
}