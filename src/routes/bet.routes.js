const express = require('express');
const router = express.Router();
// const betController = require('../controllers/bet.controller');

// 创建新投注
router.post('/', (req, res) => {
  res.json({ message: '创建新投注' });
});

// 获取投注列表
router.get('/', (req, res) => {
  res.json({ message: '获取投注列表' });
});

// 获取特定投注详情
router.get('/:betId', (req, res) => {
  res.json({ message: `获取投注 ${req.params.betId} 的详情` });
});

// 取消投注
router.delete('/:betId', (req, res) => {
  res.json({ message: `取消投注 ${req.params.betId}` });
});

// 获取用户的所有投注
router.get('/user/:userId', (req, res) => {
  res.json({ message: `获取用户 ${req.params.userId} 的所有投注` });
});

// 获取特定游戏的投注
router.get('/game/:gameId', (req, res) => {
  res.json({ message: `获取游戏 ${req.params.gameId} 的所有投注` });
});

module.exports = router; 