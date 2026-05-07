const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscriptionController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, subscriptionController.getAllSubscriptions);
router.get('/:id', authenticate, subscriptionController.getSubscriptionById);
router.post('/', authenticate, subscriptionController.createSubscription);
router.put('/:id', authenticate, subscriptionController.updateSubscription);
router.delete('/:id', authenticate, subscriptionController.deleteSubscription);

module.exports = router;
