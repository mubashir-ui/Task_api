import Note from "../models/note_model.js"


export const createTask = async (req,res) => {

    const title = req.title
    const content = req.content

    try {
        const create = await Note.create({
            title: title,
            content: content
        }).select("-createdAt -updatedAt -__v")  
        return res.status(201).json({
            message:"successfully created",
        create})  
    } catch (error) {
        console.log("error from create note controller:",error);
        throw new Error("error from db")
        
    }
}

export const findTask = async (req,res) => {
    try {
       const find = await Note.findById({_id:req.params.id}).select("-createdAt -updatedAt -__v")
       return res.status(200).json(find)
    } catch (error) {
        console.log("error from findTask controller:",error);
        throw new Error("error from db")
    }
}