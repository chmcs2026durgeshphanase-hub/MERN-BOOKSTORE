import Book from "../models/bookModel.js"
export async function getAllBooks(_,res){
   try{
        const books = await Book.find().sort({createdAt:-1})
        res.status(200).json(books)
   }catch (error){
    console.error("Error in getAllBooks controller",error)
    res.status(500).json({message:"internel server error"})

   }
}
export async function getBookById(req,res){
    try{
        
        const book = await Book.findById(req.params.id)
        if(!book)
            return res.status(404).json({message:"Book not found"})
            res.status(200).json(book)
        
    }catch (error){
        console.error("Error in getBookById controller",error)
        res.status(500).json({message:"internel server error"})
    }
}
export async function createBook(req,res){
    try{
        const {title,author, publishYear} = req.body
        if (!title || !author || !publishYear){
            res.status(404).json({ message:"All the fields are required"})
        }
        const book = new Book({title,author,publishYear})
        const savedBook = await book.save()
        res.status(201).json(savedBook)
    } catch (error){
      console.error("Error while creating book",error)
      res.status(500).json({message:"Internal server error"})
    }
}
export async function updateBook(req,res){
   try{
        const {title,author, publishYear} = req.body
        const updateBook= await Book.findByIdAndUpdate(req.params.id,req.body,{new:true})
        if(!updateBook) return res.status(404).json({message:"Book not found"})
        res.status(200).json(updateBook)
   }catch (error){
       console.error("Error in updateBook controller",error)
       res.status(500).json({message:"internel server error"})
   }
}
export async function deleteBook(req,res){
 try{
    const deleteBook= await Book.findByIdAndDelete(req.params.id)
    if(!deleteBook) return res.status(404).json({message:"Book not found"})
    res.status(200).json({message:"Book deleted successfully"})
 } catch (error){
     console.error("Error in deleteBook controller",error)
     res.status(500).json({message:"Internal server error"})
 }
}
