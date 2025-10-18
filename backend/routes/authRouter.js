import express from "express";
import authController from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ Use methods directly from the default export
router.post("/register", authController.register);
router.post("/verify-otp", authController.verifyOtp);
router.post("/login", authController.login);
router.get("/logout", isAuthenticated, authController.logout);
router.get("/me", isAuthenticated, authController.getUser);
router.post("/password/forgot", authController.forgotPassword);
router.put("/password/reset/:token", authController.resetPassword);
router.put("/password/update", isAuthenticated, authController.updatePassword);

export default router;
