const express = require('express');
const router = express.Router();
const { protect, restrictTo } = require('../controllers/authController');
const resourceController = require('../controllers/resourceController');

router.get('/stats', resourceController.getResourceStats);
router.get('/nearby', resourceController.getResourcesNearby);
router.get('/', resourceController.getAllResources);
router.get('/:id', resourceController.getResource);
router.post('/', protect, restrictTo('admin', 'coordinator'), resourceController.createResource);
router.patch('/:id', protect, restrictTo('admin', 'coordinator'), resourceController.updateResource);
router.delete('/:id', protect, restrictTo('admin'), resourceController.deleteResource);

module.exports = router;