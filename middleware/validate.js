const validateUser = (req, res, next) => {
  const { name, email } = req.body;

  // Syntactic Validation — required fields check
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: 'name aur email dono required hain'
    });
  }

  // Semantic Validation — email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format'
    });
  }

  // Name length check
  if (name.length < 2 || name.length > 50) {
    return res.status(400).json({
      success: false,
      message: 'Name 2 se 50 characters ke beech hona chahiye'
    });
  }

  // Sab theek hai — aage jao
  next();
};

module.exports = { validateUser };