// SUPABASE: replace with supabase.from("messages").insert(...) or an edge function.
const LATENCY = 600;

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const sendContactMessage = (
  payload: ContactMessage
): Promise<{ success: true }> =>
  new Promise((resolve) => {
    // In production this would persist the message / trigger an email.
    console.info("Contact message submitted:", payload);
    setTimeout(() => resolve({ success: true }), LATENCY);
  });
