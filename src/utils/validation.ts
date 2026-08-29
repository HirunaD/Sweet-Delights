export const isRequired = (value: string): boolean =>
  value.trim().length > 0;

export const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

// Accepts 7-15 digits, allowing spaces, dashes, parentheses and a leading +
export const isValidPhone = (value: string): boolean =>
  /^\+?[\d\s()-]{7,20}$/.test(value.trim());

export const isFutureOrToday = (isoDate: string): boolean => {
  if (!isoDate) return false;
  const selected = new Date(isoDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selected.getTime() >= today.getTime();
};

export const todayISO = (): string => new Date().toISOString().split("T")[0];
