import { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import FormField from "../components/Common/FormField";
import { useToast } from "../context/useToast";
import { sendContactMessage } from "../services/contactService";
import { isRequired, isValidEmail } from "../utils/validation";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", subject: "", message: "" };

function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!isRequired(form.name)) next.name = "Name is required.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isRequired(form.subject)) next.subject = "Subject is required.";
    if (!isRequired(form.message)) next.message = "Message is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }
    setSubmitting(true);
    try {
      await sendContactMessage(form);
      showToast("Message sent! We'll get back to you soon.", "success");
      setForm(initialState);
    } catch {
      showToast("Failed to send message. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-pink-700 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-white mb-2">
          Get in Touch
        </h1>
        <p className="text-center text-pink-100 mb-10">
          Questions, custom requests or feedback — we'd love to hear from you.
        </p>

        <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
          {/* Info panel */}
          <div className="lg:w-2/5 bg-white/10 backdrop-blur rounded-lg p-6 text-white space-y-6">
            <div className="flex items-start gap-3">
              <FiMapPin size={22} className="text-yellow-400 mt-1" />
              <div>
                <p className="font-semibold">Visit Us</p>
                <p className="text-pink-100">45 Baker Street, Colombo 03, Sri Lanka</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiPhone size={22} className="text-yellow-400 mt-1" />
              <div>
                <p className="font-semibold">Call Us</p>
                <p className="text-pink-100">+94 77 123 4567</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiMail size={22} className="text-yellow-400 mt-1" />
              <div>
                <p className="font-semibold">Email Us</p>
                <p className="text-pink-100">hello@sweetdelights.lk</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FiClock size={22} className="text-yellow-400 mt-1" />
              <div>
                <p className="font-semibold">Opening Hours</p>
                <p className="text-pink-100">Mon - Sat: 8:00 AM - 8:00 PM</p>
                <p className="text-pink-100">Sunday: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:w-3/5 bg-white text-black rounded-lg shadow-lg p-6 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Your name"
                required
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="you@example.com"
                required
              />
            </div>
            <FormField
              label="Subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              error={errors.subject}
              placeholder="How can we help?"
              required
            />
            <FormField
              label="Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              error={errors.message}
              placeholder="Write your message..."
              textarea
              required
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-pink-600 text-white py-3 rounded-2xl font-semibold hover:bg-pink-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
