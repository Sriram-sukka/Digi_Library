import User from "../models/userModel.js";
import Book from "../models/bookModel.js";
import Borrow from "../models/borrowedBookModel.js";
import ErrorHandler from "../middleware/errorMiddlewares.js";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";

const userController = {
  getAllUsers: async (req, res, next) => {
    try {
      const users = await User.findAll({
        where: { accountVerified: true },
        attributes: { exclude: ["password"] },
        order: [["createdAt", "DESC"]],
      });

      res.status(200).json({
        success: true,
        users,
      });
    } catch (error) {
      next(error);
    }
  },

  registerNewAdmin: async (req, res, next) => {
    try {
      if (!req.files || Object.keys(req.files).length === 0) {
        return next(new ErrorHandler("Please upload an avatar image", 400));
      }
      const { name, email, password } = req.body || {};

      if (!name || !email || !password) {
        return next(
          new ErrorHandler("Please provide all required fields", 400)
        );
      }

      const isRegistered = await User.findOne({
        where: { email, accountVerified: true },
      });
      if (isRegistered) {
        return next(new ErrorHandler("User already registered", 400));
      }

      if (password.length < 8 || password.length > 16) {
        return next(
          new ErrorHandler("Password must be between 8 and 16 characters", 400)
        );
      }

      const { avatar } = req.files;
      const allowedFormats = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
      ];

      if (!allowedFormats.includes(avatar.mimetype)) {
        return next(
          new ErrorHandler(
            "Only .jpeg, .png, and .webp formats are allowed!",
            400
          )
        );
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const cloudinaryResponse = await cloudinary.uploader.upload(
        avatar.tempFilePath,
        {
          folder: "digiLibrary/avatars",
          // width: 150,
          // crop: "scale",
        }
      );

      if (!cloudinaryResponse || cloudinaryResponse.error) {
        console.error(
          "Cloudinary upload error:",
          cloudinaryResponse.error || "Unknown cloudinary error"
        );
        return next(new ErrorHandler("Failed to upload avatar image", 500));
      }

      const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "Admin", // capital A to match ENUM
        avatar_public_id: cloudinaryResponse.public_id,
        avatar_url: cloudinaryResponse.secure_url,
        accountVerified: true,
      });

      res.status(201).json({
        success: true,
        message: "Admin registered successfully",
        admin: user,
      });
    } catch (error) {
      next(error);
    }
  },
};

export default userController;
