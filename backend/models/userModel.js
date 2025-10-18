import { DataTypes } from "sequelize";
import sequelize from "../database/db.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("Admin", "User"),
      defaultValue: "User",
    },
    accountVerified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    avatar_public_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    avatar_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    verificationCode: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    verificationCodeExpiry: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    verificationCodeCreatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    resetPasswordExpire: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    tableName: "users", // ✅ Explicit table name
  }
);

User.prototype.generateVerificationCode = async function () {
  const firstDigit = Math.floor(1 + Math.random() * 9);
  const otherDigits = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  const code = parseInt(`${firstDigit}${otherDigits}`);
  this.verificationCode = code;
  this.verificationCodeCreatedAt = Date.now();
  this.verificationCodeExpiry = Date.now() + 15 * 60 * 1000;
  return code;
};

User.prototype.generateToken = function () {
  return jwt.sign({ id: this.id }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

User.prototype.generatePasswordResetToken = function () {
  const resetToken = crypto.randomBytes(20).toString("hex");
  this.resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");
  this.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 min
  return resetToken;
};

export default User;
