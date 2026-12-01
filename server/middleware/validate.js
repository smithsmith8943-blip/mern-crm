const emailRegex = /^\S+@\S+\.\S+$/;

exports.validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });
  if (!emailRegex.test(email))
    return res.status(400).json({ message: "Invalid email format" });
  if (password.length < 6)
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  next();
};

exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password are required" });
  next();
};

exports.validateCustomer = (req, res, next) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone)
    return res.status(400).json({ message: "Name, email and phone are required" });
  if (!emailRegex.test(email))
    return res.status(400).json({ message: "Invalid email format" });
  if (!/^\d{10}$/.test(phone))
    return res.status(400).json({ message: "Phone must be 10 digits" });
  next();
};