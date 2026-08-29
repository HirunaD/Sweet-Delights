import React from "react";

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
  min?: string;
}

const FormField = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  required,
  textarea,
  min,
}: FormFieldProps) => {
  const base =
    "w-full px-4 py-2 rounded-lg border text-black focus:outline-none focus:ring-2 transition-colors";
  const state = error
    ? "border-red-400 focus:ring-red-300"
    : "border-gray-300 focus:ring-pink-400";

  return (
    <div>
      <label htmlFor={name} className="block font-medium mb-1">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          className={`${base} ${state}`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          min={min}
          className={`${base} ${state}`}
        />
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default FormField;
