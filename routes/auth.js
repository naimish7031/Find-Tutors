const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Parent = require('../models/Parent');
const Teacher = require('../models/Teacher');

// ✅ REGISTER
router.post('/register', async (req, res) => {
  try {
    const { role, password, email } = req.body;

    // Password encrypt karo
    const hashedPassword = await bcrypt.hash(password, 10);

    if (role === 'parent') {
      const exists = await Parent.findOne({ email });
      if (exists) return res.status(400).json({ message: 'Email already registered!' });

      const parent = new Parent({ ...req.body, password: hashedPassword });
      await parent.save();
      return res.status(201).json({ message: 'Parent registered successfully!' });
    }

    if (role === 'teacher') {
      const exists = await Teacher.findOne({ email });
      if (exists) return res.status(400).json({ message: 'Email already registered!' });

      const teacher = new Teacher({ ...req.body, password: hashedPassword });
      await teacher.save();
      return res.status(201).json({ message: 'Teacher registered successfully!' });
    }

    res.status(400).json({ message: 'Invalid role!' });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// ✅ LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    let user = role === 'parent'
      ? await Parent.findOne({ email })
      : await Teacher.findOne({ email });

    if (!user) return res.status(404).json({ message: 'User not found!' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Wrong password!' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(200).json({
      message: 'Login successful!',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;