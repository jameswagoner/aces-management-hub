// Phone validation regex - accepts various formats
const PHONE_REGEX = /^[\\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/;

export function validatePhone(phone: string): boolean {
  if (!phone) return true; // Optional field
  const cleaned = phone.replace(/[\s\-\.\(\)]/g, "");
  return cleaned.length >= 10 && cleaned.length <= 15 && PHONE_REGEX.test(phone);
}

export function formatPhoneNumber(phone: string | null): string {
  if (!phone) return "";
  
  // Remove all non-digit characters except leading +
  const hasPlus = phone.startsWith("+");
  const digits = phone.replace(/\D/g, "");
  
  if (digits.length === 10) {
    // Format as (XXX) XXX-XXXX
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  } else if (digits.length === 11 && digits.startsWith("1")) {
    // Format as +1 (XXX) XXX-XXXX
    return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
  } else if (hasPlus || digits.length > 10) {
    // International format - keep simple
    return phone;
  }
  
  return phone;
}

export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}
