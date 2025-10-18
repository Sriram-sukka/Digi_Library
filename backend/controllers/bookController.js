import  User  from "../models/userModel.js";
import  Book  from "../models/bookModel.js";
import ErrorHandler from "../middleware/errorMiddlewares.js";

const bookController = {

    addBook : async (req, res) => {
        const { title, author, description , quantity } = req.body;

        if (!title || !author || !description || !quantity) {
            return next(new ErrorHandler("Please enter all fields", 400));
        }  

        const book = await Book.create({
            title,
            author,
            description,
            quantity
        });
        
        res.status(201).json({  
            success: true,
            message: "Book added successfully",
            book
        });
    },
    
    deleteBook : async (req, res) => {
        const { id } = req.params;
        const book = await Book.findByPk(id);

        if (!book) {
            return next(new ErrorHandler("Book not found", 404));
        }

        await book.destroy();

        res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        }); 
    },

    getAllBooks : async (req, res) => {
        const books = await Book.findAll();
        res.status(200).json({
            success: true,
            books
        });
    }

}

export default bookController;