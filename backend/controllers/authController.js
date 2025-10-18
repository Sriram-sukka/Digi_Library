import { catchAsyncErrors } from "../middleware/catchAsyncErrors.js";
import ErrorHandler from "../middleware/errorMiddlewares.js";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";
import { sendVerificationCode } from "../utils/sendVerificationCode.js";
import { sendToken } from "../utils/sendToken.js";
import { generateForgotPasswordEmailTemplate } from "../utils/emailTemplates.js";
import { sendEmail } from "../utils/sendEmail.js";
import * as crypto from "crypto";
import { Op } from "sequelize";

const authController = {
  // ✅ Register User
  register: async (req, res, next) => {
    try {
      const { name, email, password } = req.body;
      console.log("Register API hit");

      if (!name || !email || !password) {
        return next(
          new ErrorHandler("Please provide all required fields", 400)
        );
      }

      // ✅ Check if verified user already exists
      const existingUser = await User.findOne({
        where: { email, accountVerified: true },
      });

      if (existingUser) {
        return next(new ErrorHandler("User already exists", 400));
      }

      // ✅ Check unverified attempts (Sequelize equivalent of find)
      const registrationAttemptsByUser = await User.findAll({
        where: { email, accountVerified: false },
      });

      if (registrationAttemptsByUser.length >= 5) {
        return next(
          new ErrorHandler(
            "Too many registration attempts. Please try again later.",
            429
          )
        );
      }

      // ✅ Password validation
      if (password.length < 8 || password.length > 16) {
        return next(
          new ErrorHandler("Password must be between 8 and 16 characters", 400)
        );
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      // ✅ Create new user
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        accountVerified: false,
      });

      // ✅ Generate and save verification code
      const verificationCode = Math.floor(100000 + Math.random() * 900000);
      user.verificationCode = verificationCode;
      user.verificationCodeCreatedAt = new Date();
      await user.save();

      // ✅ Send verification mail
      sendVerificationCode(verificationCode, email, res);
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  // ✅ Verify OTP
  verifyOtp: async (req, res, next) => {
    try {
      const { email, otp } = req.body;

      if (!email || !otp) {
        return next(
          new ErrorHandler("Please provide all required fields", 400)
        );
      }

      const user = await User.findOne({
        where: { email, accountVerified: false },
        order: [["createdAt", "DESC"]],
      });

      if (!user) {
        return next(
          new ErrorHandler("User not found or already verified", 404)
        );
      }

      // ✅ Compare OTP
      if (user.verificationCode !== Number(otp)) {
        return next(new ErrorHandler("Invalid verification code", 400));
      }

      // ✅ Check OTP expiration (10 min)
      const codeExpirationTime = 10 * 60 * 1000;
      if (
        Date.now() - new Date(user.verificationCodeCreatedAt).getTime() >
        codeExpirationTime
      ) {
        return next(new ErrorHandler("Verification code has expired", 400));
      }

      // ✅ Mark verified
      user.accountVerified = true;
      user.verificationCode = null;
      user.verificationCodeCreatedAt = null;
      await user.save({ validateModifiedOnly: true });

      sendToken(user, 200, "Account verified successfully", res);
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return next(
          new ErrorHandler("Please provide all required fields", 400)
        );
      }

      const user = await User.findOne({
        where: { email, accountVerified: true },
        attributes: { include: ["password"] },
      });

      if (!user) {
        return next(new ErrorHandler("Invalid email or password", 401));
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return next(new ErrorHandler("Invalid email or password", 401));
      }

      sendToken(user, 200, "Login successful", res);
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  logout: async (req, res, next) => {
    try {
      res.cookie("token", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
      });

      res.status(200).json({
        success: true,
        message: "Logged out successfully",
      });
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  getUser: async (req, res, next) => {
    try {
      const user = req.user;

      res.status(200).json({
        success: true,
        user,
      });
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  forgotPassword: async (req, res, next) => {
    try {
      const { email } = req.body;

      if (!email) {
        return next(new ErrorHandler("Please provide your email", 400));
      }

      const user = await User.findOne({
        where: { email, accountVerified: true },
      });

      if (!user) {
        return next(new ErrorHandler("User not found", 404));
      }

      // ✅ Generate and save password reset code
      const resetToken = user.generatePasswordResetToken();
      await user.save({ validateModifiedOnly: false });

      const resetPasswordUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;

      const message = generateForgotPasswordEmailTemplate(resetPasswordUrl);

      try {
        await sendEmail({
          email: user.email,
          subject: "DigiLibrary Password Recovery",
          message,
        });

        res.status(200).json({
          success: true,
          message: `Email sent to ${user.email} successfully`,
        });
      } catch (err) {
        user.resetPasswordToken = null;
        user.resetPasswordExpire = null;
        await user.save({ validateModifiedOnly: false });

        return next(new ErrorHandler("Email could not be sent", 500));
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  resetPassword: async (req, res, next) => {
    try {
      const { token } = req.params;

      const resetPasswordToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");

      const user = await User.findOne({
        where: {
          resetPasswordToken,
          resetPasswordExpire: { [Op.gt]: Date.now() },
        },
      });

      if (!user) {
        return next(new ErrorHandler("Invalid or expired token", 400));
      }

      if (req.body.password !== req.body.confirmPassword) {
        return next(new ErrorHandler("Password does not match", 400));
      }

      if (
        req.body.password.length < 8 ||
        req.body.password.length > 16 ||
        req.body.confirmPassword.length < 8 ||
        req.body.confirmPassword.length > 16
      ) {
        return next(
          new ErrorHandler("Password must be between 8 and 16 characters", 400)
        );
      }

      const hashedPassword = await bcrypt.hash(req.body.password, 10);
      user.password = hashedPassword;
      user.resetPasswordToken = null;
      user.resetPasswordExpire = null;

      await user.save();
      sendToken(user, 200, "Password reset successful", res);
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  },

  updatePassword: async (req, res, next) => {
    try {
      const user = await User.findByPk(req.user.id, {
        attributes: { include: ["password"] },
      });

      const { oldPassword, newPassword, confirmNewPassword } = req.body;

      if (!oldPassword || !newPassword || !confirmNewPassword) {
        return next(
          new ErrorHandler("Please provide all required fields", 400)
        );
      }

      const isOldPasswordValid = await bcrypt.compare(
        oldPassword,
        user.password
      );
      if (!isOldPasswordValid) {
        return next(new ErrorHandler("Old password is incorrect", 400));
      }

      if (newPassword !== confirmNewPassword) {
        return next(new ErrorHandler("New passwords do not match", 400));
      }

      if (newPassword.length < 8 || newPassword.length > 16) {
        return next(
          new ErrorHandler("Password must be between 8 and 16 characters", 400)
        );
      }

      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedNewPassword;
      await user.save({ validateModifiedOnly: true });

      res.status(200).json({
        success: true,
        message: "Password updated successfully",
      });
    } catch (err) {
      console.error(err);
      return next(new ErrorHandler("Internal Server Error", 500));
    }
  }     
};

export default authController;
