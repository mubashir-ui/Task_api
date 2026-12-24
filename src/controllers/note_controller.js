import Note from "../models/note_model.js"

// create controller 
export const createTask = async (req, res) => {

    const title = req.title
    const content = req.content

    try {
        const create = await Note.create({
            title: title,
            content: content
        }).select("-updatedAt -__v")
        return res.status(201).json({
            message: "successfully created",
            create
        })
    } catch (error) {
        console.log("error from create note controller:", error);
        throw new Error("error from db")

    }
}

// find by id task controller 
export const findTask = async (req, res) => {
    try {
        const find = await Note.findById({ _id: req.params.id }).select("-createdAt -updatedAt -__v")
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
        const result =   await Note.findByIdAndUpdate(id,
                object,
                {
                    runValidators: true, // this validates the incoming data according to schema
                    new: true // returns new updated document instead of old
                }).select("-createdAt -__v")
        if( result === null){
            throw new Error("this task_id doesn't exist")
        }
        return res.status(200).json({
            message: "updated succussfully",
            result
        })
    } catch (error) {
        console.log("error from update note controller:", error);
        throw new Error("error from db")
    }
}

// delete by id controller
export const deleteTaskById = async (req,res) => {
    let id = req.params.id
    try {
        const result = await Note.findByIdAndDelete(id)     
        // here why i deidn't make check for if id doesn't access because of least privelage
        return res.status(200).json({message:"deleted succussfully"})
    } catch (error) {
        console.log("error from delete note controller:", error);
        throw new Error("error from db")
    }
}
