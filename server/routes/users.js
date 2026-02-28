const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/all', verifyToken, isAdmin, usersController.getAllUsers);
router.put('/update/:id', verifyToken, isAdmin, usersController.updateUser);
router.delete('/delete/:id', verifyToken, isAdmin, usersController.deleteUser);

module.exports = router;
