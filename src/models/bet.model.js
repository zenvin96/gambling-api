const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Bet extends Model {
    static associate(models) {
      Bet.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
      Bet.belongsTo(models.Game, {
        foreignKey: 'gameId',
        as: 'game'
      });
      Bet.hasOne(models.Transaction, {
        foreignKey: 'relatedBetId',
        as: 'betTransaction'
      });
    }
  }

  Bet.init({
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
    gameId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'games',
        key: 'id'
      }
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    potentialWinnings: {
      type: DataTypes.DECIMAL(10, 2)
    },
    outcome: {
      type: DataTypes.ENUM('PENDING', 'WON', 'LOST', 'CANCELLED'),
      defaultValue: 'PENDING'
    },
    betDetails: {
      type: DataTypes.JSONB,
      defaultValue: {}
    }
  }, {
    sequelize,
    modelName: 'Bet',
    tableName: 'bets'
  });

  return Bet;
}; 