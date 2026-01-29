import { VALIDATION_RULES } from '../config/constants';

export const validateEmail = (email) => {
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
};

export const validatePassword = (password) => {
  return (
    password &&
    password.length >= VALIDATION_RULES.MIN_PASSWORD_LENGTH &&
    password.length <= VALIDATION_RULES.MAX_PASSWORD_LENGTH
  );
};

export const validateUsername = (username) => {
  return (
    username &&
    username.length >= VALIDATION_RULES.MIN_USERNAME_LENGTH &&
    username.length <= VALIDATION_RULES.MAX_USERNAME_LENGTH
  );
};

export const validateForm = (formData, rules) => {
  const errors = {};

  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const value = formData[field];

    if (rule.required && (!value || value.toString().trim() === '')) {
      errors[field] = rule.errorMessage || `${field} is required`;
    }

    if (value && rule.minLength && value.length < rule.minLength) {
      errors[field] = rule.errorMessage || `${field} is too short`;
    }

    if (value && rule.maxLength && value.length > rule.maxLength) {
      errors[field] = rule.errorMessage || `${field} is too long`;
    }

    if (value && rule.pattern && !rule.pattern.test(value)) {
      errors[field] = rule.errorMessage || `${field} is invalid`;
    }
  });

  return errors;
};
