import express from "express";
import { isAuthenticated, isAuthorized} from "../middleware/authMiddleware.js";
import bookController from "../controllers/bookController.js";

const router = express.Router();

router.post("/admin/add", isAuthenticated, isAuthorized("Admin"), bookController.addBook);
router.get("/all", isAuthenticated, bookController.getAllBooks);
router.delete("/delete/:id",isAuthenticated,isAuthorized("Admin"),bookController.deleteBook);

export default router;
