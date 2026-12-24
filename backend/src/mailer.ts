import nodemailer from "nodemailer";
import { config } from "./config.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: config.gmailUser, pass: config.gmailPassword },
});

export interface Email {
  to: string | undefined;
  subject: string;
  html: string;
}

export const sendEmail = async (email: Email): Promise<void> => {
  await transporter.sendMail({ from: config.gmailUser, ...email });
};
