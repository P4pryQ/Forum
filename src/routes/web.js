const express = require('express');
const router = express.Router();

const mainController = require('../controllers/mainController');
const authController = require('../controllers/authController');

router.get('/', mainController.showHome);
router.get('/likes', mainController.showLikes);
router.post('/like', mainController.toggleLike);
router.get('/theme-toggle', mainController.toggleTheme);

router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

module.exports = router;