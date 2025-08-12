const express = require('express');
const router = express.Router();
// const gameController = require('../controllers/game.controller');

// 获取所有游戏列表
router.get('/', (req, res) => {
  res.json({ message: '获取游戏列表' });
});

// 获取特定游戏详情
router.get('/:gameId', (req, res) => {
  res.json({ message: `获取游戏 ${req.params.gameId} 的详情` });
});

// 获取游戏统计数据
router.get('/:gameId/stats', (req, res) => {
  res.json({ message: `获取游戏 ${req.params.gameId} 的统计数据` });
});

// 获取游戏历史记录
router.get('/:gameId/history', (req, res) => {
  res.json({ message: `获取游戏 ${req.params.gameId} 的历史记录` });
});

module.exports = router; 