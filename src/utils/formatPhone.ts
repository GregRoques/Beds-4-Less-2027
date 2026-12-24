/** Formats a complete 10-digit number as (504) 305-4430; otherwise drops letters only. */
export const formatPhone = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10
    ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
    : value.replace(/[a-z]/gi, "");
};
