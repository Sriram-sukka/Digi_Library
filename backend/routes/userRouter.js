import express from "express";
import userController from "../controllers/userController.js";
import { isAuthenticated, isAuthorized } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/all",
  isAuthenticated,
  isAuthorized("Admin"),
  userController.getAllUsers
);
router.post(
  "/add/new-admin",
  isAuthenticated,
  isAuthorized("Admin"),
  userController.registerNewAdmin
);

export default router;
