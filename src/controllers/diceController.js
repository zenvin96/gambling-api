const { validationResult } = require('express-validator');
const { models } = require('../models');
const provablyFairService = require('../services/provably.fair.service');
const { sequelize } = require('../models');

class DiceController {
  /**
   * 获取游戏配置
   */
  async getConfig(req, res) {
    try {
      const activeServerSeed = await models.ServerSeed.findOne({
        where: { isActive: true }
      });

      const config = {
        serverSeedHash: activeServerSeed?.hash,
        clientSeed: req.user?.clientSeed,
        nonce: req.user?.nonce || 0,
        limits: {
          minBet: 0.0001,
          maxBet: 100,
          houseEdge: 0.01
        }
      };

      res.json(config);
    } catch (error) {
      console.error('Error getting dice config:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  /**
   * 下注
   */
  async placeBet(req, res) {
    const transaction = await sequelize.transaction();

    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { betAmount, target, condition, clientSeed, nonce } = req.body;
      const userId = req.user.id;

      // 验证投注金额
      if (betAmount < 0.0001 || betAmount > 100) {
        return res.status(400).json({ error: 'Invalid bet amount' });
      }

      // 验证目标数字
      if (target <= 0 || target >= 100) {
        return res.status(400).json({ error: 'Invalid target number' });
      }

      // 获取活跃的服务器种子
      const activeServerSeed = await models.ServerSeed.findOne({
        where: { isActive: true }
      });

      if (!activeServerSeed) {
        return res.status(500).json({ error: 'No active server seed found' });
      }

      // 使用提供的客户端种子或用户的默认种子
      const finalClientSeed = clientSeed || req.user.clientSeed;
      const finalNonce = nonce || req.user.nonce;

      // 验证用户余额
      const user = await models.User.findByPk(userId);
      if (user.balance < betAmount) {
        return res.status(400).json({ error: 'Insufficient balance' });
      }

      // 扣除投注金额
      await user.update({
        balance: sequelize.literal(`balance - ${betAmount}`)
      }, { transaction });

      // 创建投注交易记录
      const betTransaction = await models.Transaction.create({
        userId,
        type: 'BET_PLACEMENT',
        amount: betAmount,
        status: 'COMPLETED'
      }, { transaction });

      // 生成骰子点数
      const rollOutcome = provablyFairService.generateRoll(
        activeServerSeed.seed,
        finalClientSeed,
        finalNonce
      );

      // 计算赔率
      const multiplier = provablyFairService.calculateMultiplier(
        target,
        condition,
        0.01 // houseEdge
      );

      // 验证是否获胜
      const isWin = provablyFairService.verifyBet({
        targetNumber: target,
        condition,
        rollOutcome
      });

      // 计算奖金
      const payout = isWin ? betAmount * multiplier : 0;

      // 如果获胜，添加奖金
      let winningTransaction = null;
      if (isWin) {
        await user.update({
          balance: sequelize.literal(`balance + ${payout}`)
        }, { transaction });

        winningTransaction = await models.Transaction.create({
          userId,
          type: 'BET_WINNING',
          amount: payout,
          status: 'COMPLETED'
        }, { transaction });
      }

      // 创建投注记录
      const bet = await models.DiceBet.create({
        userId,
        betAmount,
        targetNumber: target,
        condition,
        multiplier,
        rollOutcome,
        payout,
        isWin,
        serverSeedHashUsed: activeServerSeed.hash,
        revealedServerSeed: activeServerSeed.seed,
        clientSeedUsed: finalClientSeed,
        nonceUsed: finalNonce,
        transactionId: betTransaction.id,
        winningTransactionId: winningTransaction?.id
      }, { transaction });

      // 更新用户的nonce
      await user.update({
        nonce: finalNonce + 1
      }, { transaction });

      await transaction.commit();

      res.json({
        betId: bet.id,
        rollOutcome,
        isWin,
        payout,
        newBalance: user.balance,
        revealedServerSeed: activeServerSeed.seed,
        clientSeedUsed: finalClientSeed,
        nonceUsed: finalNonce
      });
    } catch (error) {
      await transaction.rollback();
      console.error('Error placing bet:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  /**
   * 更新客户端种子
   */
  async updateClientSeed(req, res) {
    try {
      const { newClientSeed } = req.body;
      const userId = req.user.id;

      await models.User.update({
        clientSeed: newClientSeed,
        nonce: 0 // 重置nonce
      }, {
        where: { id: userId }
      });

      res.json({
        message: 'Client seed updated successfully',
        clientSeed: newClientSeed
      });
    } catch (error) {
      console.error('Error updating client seed:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  /**
   * 验证投注
   */
  async verifyBet(req, res) {
    try {
      const { serverSeed, clientSeed, nonce } = req.body;

      const rollOutcome = provablyFairService.generateRoll(
        serverSeed,
        clientSeed,
        nonce
      );

      res.json({
        rollOutcome,
        rollInteger: Math.floor(rollOutcome * 100)
      });
    } catch (error) {
      console.error('Error verifying bet:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = new DiceController(); 