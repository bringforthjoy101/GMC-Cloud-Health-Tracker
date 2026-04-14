const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUser);
router.patch('/me', userController.updateMe);
router.delete('/me', userController.deleteMe);

module.exports = router;