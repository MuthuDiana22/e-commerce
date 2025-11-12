// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware } = require('../middleware/authMiddleware');
const { authorizeAdmin } = require('../middleware/authorize');


// CRUD + Login routes
router.post('/', userController.createUser);
router.get('/',authMiddleware, userController.getUsers);
router.get('/:id',authMiddleware, userController.getUserById);
router.put('/:id',authMiddleware, userController.updateUser);
router.delete('/:id',authMiddleware, userController.deleteUser);

module.exports = router;
