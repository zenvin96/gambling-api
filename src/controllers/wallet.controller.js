const db = require('../models');
const { User } = db;

exports.getBalance = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: ['id', 'username', 'balance']
    });

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: '用户不存在'
      });
    }

    res.json({
      status: 'success',
      data: {
        balance: user.balance,
        username: user.username,
        userId: user.id
      }
    });
  } catch (error) {
    next(error);
  }
};