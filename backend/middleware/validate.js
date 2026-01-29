// Input validation middleware
const validateUser = (req, res, next) => {
  const { firstName, lastName, email, password } = req.body;

  // Check required fields
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({
      message: 'Please provide firstName, lastName, email, and password',
    });
  }

  // Validate email format
  const emailRegex = /.+\@.+\..+/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  // Validate password length
  if (password.length < 6) {
    return res.status(400).json({
      message: 'Password must be at least 6 characters long',
    });
  }

  next();
};

const validateCodeSubmission = (req, res, next) => {
  const { title, language, code } = req.body;

  if (!title || !language || !code) {
    return res.status(400).json({
      message: 'Please provide title, language, and code',
    });
  }

  const validLanguages = [
    'javascript',
    'python',
    'java',
    'cpp',
    'csharp',
    'golang',
    'rust',
    'typescript',
  ];
  if (!validLanguages.includes(language)) {
    return res.status(400).json({
      message: 'Invalid programming language',
    });
  }

  next();
};

module.exports = { validateUser, validateCodeSubmission };
