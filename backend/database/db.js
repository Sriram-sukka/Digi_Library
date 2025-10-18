// backend/database/db.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), "config/config.env"),
});

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  protocol: "postgres",
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false },
  },
  logging: false,
});

export const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to Neon PostgreSQL successfully");

    await sequelize.sync({ alter: true });
    console.log("✅ Tables synced with Neon DB");
  } catch (err) {
    console.error("❌ Unable to connect to Neon DB:", err);
    process.exit(1);
  }
};

export default sequelize;
