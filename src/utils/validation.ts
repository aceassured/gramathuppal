// utils/validation.ts

export const validateEmail = (email: string): string | null => {
  if (!email.trim()) return "Email is required.";
  if (/\s/.test(email)) return "Email cannot contain spaces.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return "Enter a valid email address.";
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) return "Password is required.";
  if (password.length < 6) return "Password must be at least 6 characters.";

  const upperCaseRegex = /[A-Z]/;
  const lowerCaseRegex = /[a-z]/;
  const digitRegex = /\d/;
  const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

  if (!upperCaseRegex.test(password)) {
    return "Password must include at least one uppercase letter.";
  }

  if (!lowerCaseRegex.test(password)) {
    return "Password must include at least one lowercase letter.";
  }

  if (!digitRegex.test(password)) {
    return "Password must include at least one number.";
  }

  if (!specialCharRegex.test(password)) {
    return "Password must include at least one special character.";
  }

  return null;
};

export const validateNewAndConfirmPassword = (
  newPassword: string,
  confirmPassword: string
): string | null => {
  const passwordError = validatePassword(newPassword);
  if (passwordError) return passwordError;

  if (newPassword !== confirmPassword) {
    return "Passwords do not match.";
  }

  return null;
};


export const validateName = (name: string): string | null => {
  if (!name.trim()) return "Name is required.";
  if (/^\s|\s$/.test(name)) return "Name should not have leading or trailing spaces.";
  if (/\d/.test(name)) return "Name should not contain numbers.";
  if (/[^a-zA-Z\s]/.test(name)) return "Name should not contain special characters.";
  return null;
};

export const validatePhone = (phone: string): string | null => {
  if (!phone.trim()) return "Phone number is required.";
  const phoneRegex = /^\+?\d{7,15}$/;
  if (!phoneRegex.test(phone)) return "Enter a valid phone number (digits only, optional +).";
  return null;
};
