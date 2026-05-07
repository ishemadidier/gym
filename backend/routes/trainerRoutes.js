const express = require('express');
const router = express.Router();
const trainerController = require('../controllers/trainerController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, trainerController.getAllTrainers);
router.get('/:id', authenticate, trainerController.getTrainerById);
router.post('/', authenticate, trainerController.createTrainer);
router.put('/:id', authenticate, trainerController.updateTrainer);
router.delete('/:id', authenticate, trainerController.deleteTrainer);

module.exports = router;
