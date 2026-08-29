import { useState } from "react";
import FormField from "../components/Common/FormField";
import { useToast } from "../context/useToast";
import { sendContactMessage } from "../services/contactService";
import { CAKE_SIZES, CAKE_FLAVORS } from "../constants/customization";
import { isRequired, isValidEmail, isValidPhone, isFutureOrToday, todayISO } from "../utils/validation";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  occasion: string;
  size: string;
  flavor: string;
  neededBy: string;
  details: string;
}

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  occasion: "",
  size: CAKE_SIZES[0].label,
  flavor: CAKE_FLAVORS[0].label,
  neededBy: "",
  details: "",
};

function CustomCake() {
  const { showToast } = useToast();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!isRequired(form.fullName)) next.fullName = "Full name is required.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isValidPhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!isRequired(form.occasion)) next.occasion = "Please tell us the occasion.";
    if (!isRequired(form.neededBy)) next.neededBy = "Please choose a date.";
    else if (!isFutureOrToday(form.neededBy)) next.neededBy = "Date cannot be in the past.";
    if (!isRequired(form.details)) next.details = "Please describe your dream cake.";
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
      await sendContactMessage({
        name: form.fullName,
        email: form.email,
        subject: `Custom Cake Request - ${form.occasion}`,
        message: `Phone: ${form.phone}\nSize: ${form.size}\nFlavor: ${form.flavor}\nNeeded by: ${form.neededBy}\n\n${form.details}`,
      });
      showToast("Custom cake request sent! We'll be in touch soon.", "success");
      setForm(initialState);
    } catch {
      showToast("Failed to send request. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-pink-700 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 py-12 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-white mb-2">
          Design Your Custom Cake
        </h1>
        <p className="text-center text-pink-100 mb-10">
          Dreaming of something special? Tell us what you have in mind and our
          bakers will craft it for you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white text-black rounded-lg shadow-lg p-6 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              label="Full Name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              error={errors.fullName}
              placeholder="Jane Doe"
              required
            />
            <FormField
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              error={errors.phone}
              placeholder="+94 77 123 4567"
              required
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="jane@example.com"
              required
            />
            <FormField
              label="Occasion"
              name="occasion"
              value={form.occasion}
              onChange={handleChange}
              error={errors.occasion}
              placeholder="Birthday, Wedding, Anniversary..."
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="size" className="block font-medium mb-1">
                Size
              </label>
              <select
                id="size"
                name="size"
                value={form.size}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                {CAKE_SIZES.map((s) => (
                  <option key={s.label} value={s.label}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="flavor" className="block font-medium mb-1">
                Flavor
              </label>
              <select
                id="flavor"
                name="flavor"
                value={form.flavor}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                {CAKE_FLAVORS.map((f) => (
                  <option key={f.label} value={f.label}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <FormField
            label="Needed By"
            name="neededBy"
            type="date"
            value={form.neededBy}
            onChange={handleChange}
            error={errors.neededBy}
            min={todayISO()}
            required
          />

          <FormField
            label="Describe Your Cake"
            name="details"
            value={form.details}
            onChange={handleChange}
            error={errors.details}
            placeholder="Colors, theme, tiers, dietary needs, inscription..."
            textarea
            required
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-pink-600 text-white py-3 rounded-2xl font-semibold hover:bg-pink-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Sending Request..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustomCake;
