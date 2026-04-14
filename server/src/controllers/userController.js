const User = require('../models/User');
const { protect, restrictTo } = require('./authController');

exports.getAllUsers = [protect, restrictTo('admin'), async (req, res, next) => {
  try {
    const users = await User.find().select('-password');
    res.json({ status: 'success', results: users.length, data: users });
  } catch (error) {
    next(error);
  }
}];

exports.getUser = [protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ status: 'fail', message: 'User not found' });
    }
    res.json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
}];

exports.updateMe = [protect, async (req, res, next) => {
  try {
    const { name, organization, location } = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, { name, organization, location }, { new: true, runValidators: true }).select('-password');
    res.json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
}];

exports.deleteMe = [protect, async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    res.cookie('jwt', 'deleted', { expires: new Date(Date.now() + 1000) });
    res.status(204).json({ status: 'success', data: null });
  } catch (error) {
    next(error);
  }
}];