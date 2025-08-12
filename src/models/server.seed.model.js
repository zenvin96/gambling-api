const { Model, DataTypes } = require('sequelize');
const { v4: uuidv4 } = require('uuid');

module.exports = (sequelize) => {
  class ServerSeed extends Model {
    static associate(models) {
      // 定义关联关系
    }
  }

  ServerSeed.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: () => uuidv4(),
      primaryKey: true
    },
    seed: {
      type: DataTypes.STRING,
      allowNull: false
    },
    hash: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_active'
    },
    is_exhausted: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      field: 'is_exhausted'
    }
  }, {
    sequelize,
    modelName: 'ServerSeed',
    tableName: 'server_seeds',
    underscored: true,
    timestamps: true
  });

  return ServerSeed;
}; 