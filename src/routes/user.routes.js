const express = require('express');
const router = express.Router();
// const userController = require('../controllers/user.controller');

// 获取用户信息
router.get('/profile', (req, res) => {
  res.json({ message: '获取用户信息' });
});

// 更新用户信息
router.put('/profile', (req, res) => {
  res.json({ message: '更新用户信息' });
});

// 获取用户余额
router.get('/balance', (req, res) => {
  res.json({ message: '获取用户余额' });
});

// 获取用户投注历史
router.get('/bet-history', (req, res) => {
  res.json({ message: '获取用户投注历史' });
});

module.exports = router; 