const { Model, DataTypes } = require('sequelize');
const { v4: uuidv4 } = require('uuid');

module.exports = (sequelize) => {
  class DiceBet extends Model {
    static associate(models) {
      DiceBet.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
      DiceBet.belongsTo(models.Transaction, {
        foreignKey: 'transactionId',
        as: 'betTransaction'
      });
      DiceBet.belongsTo(models.Transaction, {
        foreignKey: 'winningTransactionId',
        as: 'winningTransaction'
      });
    }
  }

  DiceBet.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: () => uuidv4(),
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
    betAmount: {
      type: DataTypes.DECIMAL(20, 8),
      allowNull: false
    },
    targetNumber: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false
    },
    condition: {
      type: DataTypes.ENUM('UNDER', 'OVER'),
      allowNull: false
    },
    multiplier: {
      type: DataTypes.DECIMAL(10, 4),
      allowNull: false
    },
    rollOutcome: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false
    },
    payout: {
      type: DataTypes.DECIMAL(20, 8),
      allowNull: false,
      defaultValue: 0
    },
    isWin: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    serverSeedHashUsed: {
      type: DataTypes.STRING,
      allowNull: false
    },
    revealedServerSeed: {
      type: DataTypes.STRING,
      allowNull: true
    },
    clientSeedUsed: {
      type: DataTypes.STRING,
      allowNull: false
    },
    nonceUsed: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    transactionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'transactions',
        key: 'id'
      }
    },
    winningTransactionId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'transactions',
        key: 'id'
      }
    }
  }, {
    sequelize,
    modelName: 'DiceBet',
    tableName: 'dice_bets',
    timestamps: true
  });

  return DiceBet;
}; 