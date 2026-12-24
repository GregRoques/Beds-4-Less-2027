/** Empty in production: Apache serves the site and the API from one domain. */
const API_BASE: string = import.meta.env.VITE_API_URL ?? "";

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const sendContactMessage = async (message: ContactMessage): Promise<void> => {
  const response = await fetch(`${API_BASE}/personaldata`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...message, subject: "New Email for Beds 4 Less" }),
  });
  if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
};
