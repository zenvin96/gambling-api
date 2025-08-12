const { Model, DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  class Game extends Model {
    static associate(models) {
      Game.hasMany(models.Bet, {
        foreignKey: 'gameId',
        as: 'bets'
      });
    }
  }

  Game.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'Game',
    tableName: 'games'
  });

  return Game;
}; 