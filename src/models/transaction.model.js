const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Transaction extends Model {
    static associate(models) {
      Transaction.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
      Transaction.belongsTo(models.Bet, {
        foreignKey: 'relatedBetId',
        as: 'relatedBet'
      });
    }
  }

  Transaction.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    type: {
      type: DataTypes.ENUM('DEPOSIT', 'WITHDRAWAL', 'BET_PLACEMENT', 'WINNING', 'REFUND'),
      allowNull: false
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    relatedBetId: {
      type: DataTypes.UUID,
      references: {
        model: 'bets',
        key: 'id'
      }
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'COMPLETED', 'FAILED', 'CANCELLED'),
      defaultValue: 'PENDING'
    }
  }, {
    sequelize,
    modelName: 'Transaction',
    tableName: 'transactions'
  });

  return Transaction;
}; 