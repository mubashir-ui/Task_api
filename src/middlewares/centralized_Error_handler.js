export const error_handler = (error,req,res,next) =>{

    if (error.message === "title is missing") {
        return res.status(400).json({message:"fill title field"})
    }

    if (error.message === "content is missing") {
        return res.status(400).json({message:"fill content field"})
    }

    if (error.message === "title is missing") {
        return res.status(400).json({message:"invalid title type"})
    }

    if (error.message === "content is missing") {
        return res.status(400).json({message:"invalid content type"})
    }

    if (error.message === "title exceded limit") {
        return res.status(422).json({message:"title should be less then 100"})
    }
    if (error.message === "content exceded limit") {
        return res.status(422).json({message:"content should be less then 1000"})
    }
    if(error.message === "error from db"){
        return res.status(500).json({message:"server issue"})
    }
    if (error.message === "id doesn't exist") {
        return res.status(400).json({message:"provide id"})
    }
}