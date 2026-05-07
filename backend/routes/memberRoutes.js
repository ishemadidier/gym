const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, memberController.getAllMembers);
router.get('/:id', authenticate, memberController.getMemberById);
router.post('/', authenticate, memberController.createMember);
router.put('/:id', authenticate, memberController.updateMember);
router.delete('/:id', authenticate, memberController.deleteMember);

module.exports = router;
