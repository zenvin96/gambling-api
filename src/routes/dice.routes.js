const express = require('express');
const { body } = require('express-validator');
const diceController = require('../controllers/diceController');
const { isAuthenticated } = require('../middlewares/authMiddleware');

const router = express.Router();

// 获取游戏配置
router.get('/config', isAuthenticated, diceController.getConfig.bind(diceController));

// 下注
router.post('/bet', [
  isAuthenticated,
  body('betAmount').isFloat({ min: 0.0001, max: 100 }),
  body('target').isFloat({ min: 0.01, max: 99.99 }),
  body('condition').isIn(['UNDER', 'OVER']),
  body('clientSeed').optional().isString(),
  body('nonce').optional().isInt({ min: 0 })
], diceController.placeBet.bind(diceController));

// 更新客户端种子
router.post('/seeds', [
  isAuthenticated,
  body('newClientSeed').isString()
], diceController.updateClientSeed.bind(diceController));

// 验证投注
router.post('/verify', [
  body('serverSeed').isString(),
  body('clientSeed').isString(),
  body('nonce').isInt({ min: 0 })
], diceController.verifyBet.bind(diceController));

module.exports = router; 