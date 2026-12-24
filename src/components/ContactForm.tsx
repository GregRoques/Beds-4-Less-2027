import { useState, type ChangeEvent, type FormEvent } from "react";
import { BUSINESS } from "../config/business";
import { sendContactMessage, type ContactMessage } from "../utils/api";
import { formatPhone } from "../utils/formatPhone";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

type Status = "idle" | "sending" | "sent" | "failed";

const EMPTY: ContactMessage = { name: "", email: "", phone: "", message: "" };

export const ContactForm = () => {
  const [fields, setFields] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = ({ target }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = target.name === "phone" ? formatPhone(target.value) : target.value;
    setFields((current) => ({ ...current, [target.name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendContactMessage(fields);
      setFields(EMPTY);
      setStatus("sent");
    } catch {
      // Keep what they typed so they can try again.
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Full Name</label>
        <input id="name" name="name" className="form-control" placeholder="Enter your name" autoComplete="name" maxLength={100} required value={fields.name} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email Address</label>
        <input id="email" name="email" type="email" className="form-control" placeholder="name@example.com" autoComplete="email" required value={fields.email} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label htmlFor="phone" className="form-label">Phone Number <span className="text-secondary">(optional)</span></label>
        <input id="phone" name="phone" type="tel" className="form-control" placeholder="(504) 000-0000" autoComplete="tel-national" maxLength={20} value={fields.phone} onChange={handleChange} />
      </div>
      <div className="mb-3">
        <label htmlFor="message" className="form-label">Message</label>
        <textarea id="message" name="message" rows={5} className="form-control" placeholder="Type your message here..." maxLength={5000} required value={fields.message} onChange={handleChange} />
      </div>
      <button type="submit" className="btn btn-primary d-inline-flex align-items-center gap-2" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"}
        <Icon name="arrow" />
      </button>
      <div aria-live="polite">
        {status === "sent" && <p className="alert alert-success mt-3 mb-0">Thank you. Your message has been sent.</p>}
        {status === "failed" && (
          <p className="alert alert-danger mt-3 mb-0">
            Your message could not be sent. Please try again, call {BUSINESS.phone}, or email {BUSINESS.email}.
          </p>
        )}
      </div>
      <p className="small mt-3 mb-0">
        <ExternalLink href={BUSINESS.financingUrl} className="text-secondary text-decoration-underline">Learn about Assisted Funding</ExternalLink>
      </p>
    </form>
  );
};
