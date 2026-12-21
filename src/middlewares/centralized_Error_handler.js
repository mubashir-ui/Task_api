export const error_handler = (error,req,res,next) =>{

    if (error.message === "title is missing") {
        return res.status(400).json({message:"fill title field"})
    }

    if (error.message === "content is missing") {
        return res.status(400).json({message:"fill content field"})
    }

    if (error.message === "title is missing") {
        res.status(400).json({message:"invalid title type"})
    }
    
    if (error.message === "content is missing") {
        res.status(400).json({message:"invalid content type"})
    }

}