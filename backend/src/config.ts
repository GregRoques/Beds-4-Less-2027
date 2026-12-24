import "dotenv/config";

const env = process.env;

export const config = {
  port: Number(env.PORT) || 2000,
  isProduction: env.NODE_ENV === "production",
  corsOrigin: env.CORS_ORIGIN || "http://localhost:3000",
  gmailUser: env.GMAIL_USER,
  gmailPassword: env.GMAIL_APP_PASSWORD,
  contactEmail: env.EMAIL_TO,
};
