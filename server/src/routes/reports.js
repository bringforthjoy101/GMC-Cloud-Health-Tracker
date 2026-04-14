const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../controllers/authController');
const reportController = require('../controllers/reportController');

router.post('/', protect, reportController.createReport);
router.get('/', protect, restrictTo('admin', 'coordinator'), reportController.getReports);
router.patch('/:id/resolve', protect, restrictTo('admin', 'coordinator'), reportController.resolveReport);

module.exports = router;