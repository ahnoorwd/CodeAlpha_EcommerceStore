const userInfo = (u) => ({ id: u._id, name: u.name, email: u.email, isAdmin: u.isAdmin });

// Called right after register/login; saves the name given at sign-up
exports.syncUser = async (req, res) => {
  try {
    const { name } = req.body;
    if (name && name !== req.user.name) {
      req.user.name = name;
      await req.user.save();
    }
    res.json(userInfo(req.user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMe = (req, res) => res.json(userInfo(req.user));