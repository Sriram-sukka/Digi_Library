import User from "../models/userModel.js";
import Book from "../models/bookModel.js";
import Borrow from "../models/borrowedBookModel.js";
import ErrorHandler from "../middleware/errorMiddlewares.js";
import { calculateFine } from "../utils/fineCalculator.js";

const borrowController = {
  borrowedBooks: async (req, res, next) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return next(new ErrorHandler("User not found", 404));
      }

      const borrowedBooks = await Borrow.findAll({
        where: { userId },
        include: [{ model: Book }],
        order: [["borrowDate", "DESC"]],
      });

      res.status(200).json({
        success: true,
        borrowedBooks,
      });
    } catch (error) {
      next(error);
    }
  },

  recordBorrowedBooks: async (req, res, next) => {
    try {
      const { id } = req.params; // book ID
      const { email } = req.body; // user email

      if (!email) {
        return next(new ErrorHandler("Please provide user email", 400));
      }

      // ✅ Find the book by ID
      const book = await Book.findByPk(id);
      if (!book) return next(new ErrorHandler("Book not found", 404));

      // ✅ Find the user by email
      const user = await User.findOne({ where: { email } });
      if (!user) return next(new ErrorHandler("User not found", 404));

      // ✅ Check if user already borrowed this book and not yet returned
      const alreadyBorrowed = await Borrow.findOne({
        where: {
          userId: user.id,
          bookId: book.id,
          returnDate: null,
        },
      });

      if (alreadyBorrowed) {
        return next(
          new ErrorHandler("User has already borrowed this book", 400)
        );
      }

      // ✅ Check book quantity
      if (book.quantity <= 0) {
        return next(new ErrorHandler("Book is currently unavailable", 400));
      }

      // ✅ Update quantity and availability
      book.quantity -= 1;
      book.availability = book.quantity > 0;
      await book.save();

      // ✅ Record the borrowing
      const dueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
      const borrowRecord = await Borrow.create({
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        bookId: book.id,
        borrowDate: new Date(),
        dueDate,
        returnDate: null,
      });

      // ✅ Send success response
      res.status(200).json({
        success: true,
        message: `Book "${book.title}" has been borrowed by ${user.name}`,
        borrowRecord,
      });
    } catch (error) {
      next(error);
    }
  },

  getBorrowedBooksForAdmin: async (req, res, next) => {
    try {
      const borrowRecords = await Borrow.findAll({
        include: [{ model: User }, { model: Book }],
        order: [["createdAt", "DESC"]],
      });

      res.status(200).json({
        success: true,
        borrowRecords,
      });
    } catch (error) {
      next(error);
    }
  },

  returnBorrowedBook: async (req, res, next) => {
    const { bookId } = req.params;
    const { email } = req.body;

    // Validate inputs
    if (!email) {
      return next(new ErrorHandler("Please provide user email", 400));
    }

    // Ensure book exists
    const book = await Book.findByPk(bookId);
    if (!book) return next(new ErrorHandler("Book not found", 404));

    // Ensure user exists and is verified
    const user = await User.findOne({
      where: { email, accountVerified: true },
    });
    if (!user) return next(new ErrorHandler("User not found", 404));

    // Find active borrow record
    const borrow = await Borrow.findOne({
      where: { userId: user.id, bookId: book.id, returnDate: null },
    });

    if (!borrow) {
      return next(new ErrorHandler("You have not borrowed this book", 404));
    }

    // Update book stock
    book.quantity += 1;
    book.availability = book.quantity > 0;
    await book.save();

    // Close borrow record and compute fine
    const returnDate = new Date();
    borrow.returnDate = returnDate;
    // Keep legacy boolean in sync (model uses `retuned`)
    borrow.retuned = true;
    const fine = calculateFine(borrow.dueDate, returnDate);
    borrow.fine = fine;
    await borrow.save();

    res.status(200).json({
      success: true,
      message:
        fine === 0
          ? "Book returned successfully with no fine"
          : `Book returned successfully, your fine is $${fine.toFixed(2)}`,
      borrowRecord: borrow,
    });
  },
};

export default borrowController;
