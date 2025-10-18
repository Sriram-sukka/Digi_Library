import cron from "node-cron"; // helps in scheduling
import Borrow from "../models/borrowedBookModel.js";
import User from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";

export const notifyUsers = () => {
  // Schedule a single cron job that runs every 5 seconds
  cron.schedule("*/30 * * * *", async () => {
    
    try {
        const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const borrowers = await Borrow.findAll({
            dueDate: { $lt: oneDayAgo },
            returnDate: null,
            notified: false,
        });

        for (const element of borrowers) {
            if(element.user && element.user.email){
                
                sendEmail({
                  email: element.user.email,
                  subject: " Book Return Reminder",
                  message: `Dear ${element.user.name},\n\nThis is a friendly reminder that the book you borrowed is overdue. Please return it as soon as possible to avoid any late fees.\n\nThank you,\nDigiLibrary Team`,
                });
                element.notified = true;
                await element.save();
                console.log(`Notification sent to ${element.user.email}`);
            }
        }
    } catch (error) {
      console.error("Error in notification service:", error);
    }

  });

  
};
