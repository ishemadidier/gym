const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { authenticate } = require('../middleware/auth');

router.get('/revenue', authenticate, reportController.getRevenueReport);
router.get('/members', authenticate, reportController.getMemberReport);
router.get('/trainers', authenticate, reportController.getTrainerReport);
router.get('/bill/:MemberID', authenticate, reportController.generateBill);

module.exports = router;
