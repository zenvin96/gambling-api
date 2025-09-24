const express = require('express');
const router = express.Router();
const walletController = require('../controllers/wallet.controller');
const { isAuthenticated } = require('../middlewares/authMiddleware');

router.get('/balance', isAuthenticated, walletController.getBalance);

module.exports = router;