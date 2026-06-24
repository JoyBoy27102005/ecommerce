const otpGenerator = require('otp-generator');
const sendEmail = require('../utils/sendEmail');
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      return next(new Error('User already exists'));
    }

    const user = await User.create({ name, email, password });
    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(400);
      next(new Error('Invalid user data'));
    }
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401);
      next(new Error('Invalid email or password'));
    }
  } catch (error) {
    next(error);
  }
});

const { protect } = require('../middleware/auth');
router.get('/profile', protect, async (req, res, next) => {
  try {
    res.json(req.user);
  } catch (error) {
    next(error);
  }
});

router.put('/profile', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

      const emailExists = await User.findOne({
      email: req.body.email,
      _id: { $ne: req.user._id }
    });

    if (emailExists) {
      res.status(400);
      return next(new Error('Email already in use'));
    }
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      token: generateToken(updatedUser._id)
    });
  } catch (error) {
    next(error);
  }
});
router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false
    });

    user.resetOTP = otp;
    user.resetOTPExpiry = Date.now() + 10 * 60 * 1000;

    await user.save();

    await sendEmail(email, otp);

    res.json({
      message: 'OTP sent successfully'
    });

  } catch (error) {
    next(error);
  }
});

router.post('/verify-otp', async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    if (!user.resetOTP) {
      res.status(400);
      return next(new Error('No OTP found'));
    }

    if (user.resetOTP !== otp) {
      res.status(400);
      return next(new Error('Invalid OTP'));
    }

    if (user.resetOTPExpiry < Date.now()) {
      res.status(400);
      return next(new Error('OTP expired'));
    }

    res.json({
      message: 'OTP verified successfully'
    });

  } catch (error) {
    next(error);
  }
});

router.post('/reset-password', async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }

    if (!user.resetOTP) {
      res.status(400);
      return next(new Error('No OTP found'));
    }

    if (user.resetOTP !== otp) {
      res.status(400);
      return next(new Error('Invalid OTP'));
    }

    if (user.resetOTPExpiry < Date.now()) {
      res.status(400);
      return next(new Error('OTP expired'));
    }

    user.password = newPassword;

    // Clear OTP after successful reset
    user.resetOTP = undefined;
    user.resetOTPExpiry = undefined;

    await user.save();

    res.json({
      message: 'Password reset successful'
    });

  } catch (error) {
    next(error);
  }
});
module.exports = router;
