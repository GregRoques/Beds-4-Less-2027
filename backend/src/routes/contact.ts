import { Router, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { body, validationResult } from "express-validator";
import xss from "xss";
import { config } from "../config.js";
import { sendEmail } from "../mailer.js";

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many submissions. Please try again later." },
});

const formatPhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10
    ? `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
    : "None Provided";
};

const validationRules = [
  body("name").isString().trim().notEmpty().withMessage("Name is required.").isLength({ max: 100 }),
  body("email").isString().trim().isEmail().withMessage("A valid email is required.").normalizeEmail(),
  body("phone").isString().trim().isLength({ max: 30 }),
  body("message").isString().trim().notEmpty().withMessage("Message is required.").isLength({ max: 5000 }),
  body("subject").isString().trim().notEmpty().withMessage("Subject is required.").isLength({ max: 200 }),
];

export const contactRouter = Router();

contactRouter.post("/", contactLimiter, validationRules, async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ success: false, errors: errors.array() });
    return;
  }
  const { name, email, phone, message, subject } = req.body as Record<string, string>;
  try {
    await sendEmail({
      to: config.contactEmail,
      subject: xss(subject ?? ""),
      html: `
        <p><strong>From:</strong> ${xss(name ?? "")}</p>
        <p><strong>Email:</strong> ${xss(email ?? "")}</p>
        <p><strong>Phone:</strong> ${formatPhone(phone ?? "")}</p>
        <p><strong>Date:</strong> ${new Date().toISOString().slice(0, 10)}</p>
        <hr>
        <p>${xss(message ?? "")}</p>
      `,
    });
    res.json({ success: true, message: "Message sent successfully." });
  } catch (error) {
    console.error("Email error:", error instanceof Error ? error.message : error);
    res.status(500).json({ success: false, message: "Failed to send message." });
  }
});
