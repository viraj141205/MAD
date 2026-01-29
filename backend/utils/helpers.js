// Helper functions
const generateError = (message, status = 500) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhoneNumber = (phone) => {
  const phoneRegex = /^\d{10}$/;
  return phoneRegex.test(phone);
};

const truncateString = (str, length = 100) => {
  if (str.length > length) {
    return str.substring(0, length) + '...';
  }
  return str;
};

const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

const paginate = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return { skip, limit };
};

module.exports = {
  generateError,
  validateEmail,
  validatePhoneNumber,
  truncateString,
  formatDate,
  paginate,
};
