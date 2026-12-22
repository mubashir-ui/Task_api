export const validation = (req,res,next) => {
    const {title,content} = req?.body ?? {} // here if the req or body doesn't exist  means null or undefined it wil throw typo error

    if (!title ) {
        throw new Error("title is missing")
    }
    if (!content) {
        throw new Error("content is missing")
    }

    if(typeof(title) !== "string"){
        throw new Error("invalid title")
    }
    if(typeof(content) !== "string"){
        throw new Error("invalid content")
    }

    if (title.length >= 100) {
        throw new Error("title exceded limit")
    }
    if (content.length >= 1000) {
        throw new Error("content exceded limit")
    }
    req.title = title
    req.content = content
    next()


} 

export const find_validation = (req,res,next) => {
    const id = req?.params?.id
    // console.log("reached");
    
    if (!id) {
        throw new Error("id doesn't exist")
    }
    next()
}