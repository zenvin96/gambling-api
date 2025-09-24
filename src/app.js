const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { sequelize } = require('./models');

// 导入路由
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const gameRoutes = require('./routes/game.routes');
const betRoutes = require('./routes/bet.routes');
const transactionRoutes = require('./routes/transaction.routes');
const diceRoutes = require('./routes/dice.routes');
const walletRoutes = require('./routes/wallet.routes');

// 导入中间件
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// 路由 - 使用 v1 版本前缀
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/games', gameRoutes);
app.use('/api/v1/bets', betRoutes);
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/dice', diceRoutes);
app.use('/api/v1/wallet', walletRoutes);

// 错误处理
app.use(errorHandler);

// 数据库连接测试
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('数据库连接成功。');
  } catch (error) {
    console.error('无法连接到数据库:', error);
  }
};

testConnection();

module.exports = app; 