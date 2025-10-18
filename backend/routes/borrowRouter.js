import express from 'express';
import borrowController from '../controllers/borrowController.js';
import { isAuthenticated,isAuthorized } from "../middleware/authMiddleware.js";


const router = express.Router();

router.post('/record-borrow-book/:id',isAuthenticated,isAuthorized("Admin"),borrowController.recordBorrowedBooks);

router.get('/borrowed-books-by-users',isAuthenticated,isAuthorized("Admin"), borrowController.getBorrowedBooksForAdmin);
 
router.get('/my-borrowed-books',isAuthenticated, borrowController.borrowedBooks);

router.put(
  "/return-borrowed-book/:bookId",isAuthenticated,isAuthorized("Admin"),borrowController.returnBorrowedBook);

export default router;