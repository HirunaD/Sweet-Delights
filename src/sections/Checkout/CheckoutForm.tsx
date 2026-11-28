import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/useCart";
import { useToast } from "../../context/useToast";
import FormField from "../../components/Common/FormField";
import { createOrder, NewOrder } from "../../services/cakeService";
import { DeliveryMethod } from "../../types/order";
import {
  DELIVERY_FEE,
  DELIVERY_TIME_SLOTS,
} from "../../constants/Cart/cart.constants";
import {
  isRequired,
  isValidEmail,
  isValidPhone,
  isFutureOrToday,
  todayISO,
} from "../../utils/validation";

const formatLkr = (amount: number): string =>
  new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 2,
  }).format(amount);

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  notes: string;
  deliveryDate: string;
  deliveryTime: string;
}

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  street: "",
  city: "",
  postalCode: "",
  notes: "",
  deliveryDate: "",
  deliveryTime: DELIVERY_TIME_SLOTS[0],
};

const CheckoutForm = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [method, setMethod] = useState<DeliveryMethod>("delivery");
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = method === "delivery" ? DELIVERY_FEE : 0;
  const total = totalPrice + deliveryFee;

  // Empty-cart guard.
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-20 text-center text-white">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="mb-8">Add some cakes before checking out.</p>
        <Link
          to="/menu"
          className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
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

    if (method === "delivery") {
      if (!isRequired(form.street)) next.street = "Street address is required.";
      if (!isRequired(form.city)) next.city = "City is required.";
      if (!isRequired(form.postalCode))
        next.postalCode = "Postal code is required.";
    }

    if (!isRequired(form.deliveryDate)) {
      next.deliveryDate = "Please choose a date.";
    } else if (!isFutureOrToday(form.deliveryDate)) {
      next.deliveryDate = "Date cannot be in the past.";
    }

    if (!DELIVERY_TIME_SLOTS.includes(form.deliveryTime)) {
      next.deliveryTime = "Please choose a valid time slot.";
    }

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
    const payload: NewOrder = {
      customer_name: form.fullName.trim(),
      customer_phone: form.phone.trim(),
      customer_email: form.email.trim(),
      delivery_type: method,
      delivery_address:
        method === "delivery"
          ? [form.street, form.city, form.postalCode]
              .map((part) => part.trim())
              .join(", ")
          : null,
      delivery_date: form.deliveryDate,
      delivery_slot: form.deliveryTime,
      items: items.map((item) => ({ ...item })),
      total_amount: total,
      notes: form.notes.trim() || null,
    };

    try {
      const order = await createOrder(payload);
      clearCart();
      showToast("Order placed successfully!", "success");
      navigate(`/order-confirmation/${order.id}`, { state: { order } });
    } catch (error) {
      console.error("Failed to place order:", error);
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 text-white">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col lg:flex-row gap-8 items-start"
      >
        {/* Left: form fields */}
        <div className="flex-1 w-full bg-white text-black rounded-lg shadow-lg p-6 space-y-6">
          {/* Delivery method toggle */}
          <div>
            <p className="font-semibold mb-2">Delivery Method</p>
            <div className="grid grid-cols-2 gap-3">
              {(["delivery", "pickup"] as DeliveryMethod[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`py-3 rounded-lg border font-medium capitalize transition-colors ${
                    method === m
                      ? "bg-pink-600 text-white border-pink-600"
                      : "bg-white text-pink-600 border-gray-300 hover:bg-pink-50"
                  }`}
                >
                  {m === "delivery" ? "Delivery" : "Store Pickup"}
                </button>
              ))}
            </div>
          </div>

          {/* Contact details */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Your Details</h2>
            <FormField
              label="Full Name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              error={errors.fullName}
              placeholder="Jane Doe"
              required
            />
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
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="+94 77 123 4567"
                required
              />
            </div>
          </div>

          {/* Address (delivery only) */}
          {method === "delivery" && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Delivery Address</h2>
              <FormField
                label="Street Address"
                name="street"
                value={form.street}
                onChange={handleChange}
                error={errors.street}
                placeholder="123 Main Street"
                required
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                  label="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  error={errors.city}
                  placeholder="Colombo"
                  required
                />
                <FormField
                  label="Postal Code"
                  name="postalCode"
                  value={form.postalCode}
                  onChange={handleChange}
                  error={errors.postalCode}
                  placeholder="00300"
                  required
                />
              </div>
              <FormField
                label="Delivery Notes"
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Landmark, gate code, etc. (optional)"
                textarea
              />
            </div>
          )}

          {/* Schedule */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">
              {method === "delivery" ? "Delivery" : "Pickup"} Schedule
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField
                label="Date"
                name="deliveryDate"
                type="date"
                value={form.deliveryDate}
                onChange={handleChange}
                error={errors.deliveryDate}
                min={todayISO()}
                required
              />
              <div>
                <label htmlFor="deliveryTime" className="block font-medium mb-1">
                  Time Slot<span className="text-red-500"> *</span>
                </label>
                <select
                  id="deliveryTime"
                  name="deliveryTime"
                  value={form.deliveryTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-pink-400"
                >
                  {DELIVERY_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right: order summary */}
        <div className="w-full lg:w-96 bg-white text-black rounded-lg shadow-lg p-6 h-fit lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="divide-y max-h-64 overflow-y-auto mb-4">
            {items.map((item) => (
              <div key={item.cartItemId} className="flex gap-3 py-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 object-cover rounded-md"
                />
                <div className="flex-1 text-sm">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-gray-500">
                    {[item.size, item.flavor].filter(Boolean).join(" • ")}
                  </p>
                  <p className="text-gray-500">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-sm">
                  {formatLkr(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>{formatLkr(totalPrice)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>{method === "delivery" ? "Delivery" : "Pickup"}</span>
            <span>{formatLkr(deliveryFee)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold border-t pt-4 mb-6">
            <span>Total</span>
            <span className="text-pink-600">{formatLkr(total)}</span>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-yellow-500 text-black py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </button>
          <p className="text-xs text-gray-500 text-center mt-3">
            Payment is collected on {method === "delivery" ? "delivery" : "pickup"}.
          </p>
        </div>
      </form>
    </div>
  );
};

export default CheckoutForm;
