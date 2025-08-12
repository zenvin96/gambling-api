'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('dice_bets', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      betAmount: {
        type: Sequelize.DECIMAL(20, 8),
        allowNull: false
      },
      targetNumber: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false
      },
      condition: {
        type: Sequelize.ENUM('UNDER', 'OVER'),
        allowNull: false
      },
      multiplier: {
        type: Sequelize.DECIMAL(10, 4),
        allowNull: false
      },
      rollOutcome: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: false
      },
      payout: {
        type: Sequelize.DECIMAL(20, 8),
        allowNull: false,
        defaultValue: 0
      },
      isWin: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      serverSeedHashUsed: {
        type: Sequelize.STRING,
        allowNull: false
      },
      revealedServerSeed: {
        type: Sequelize.STRING,
        allowNull: true
      },
      clientSeedUsed: {
        type: Sequelize.STRING,
        allowNull: false
      },
      nonceUsed: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      transactionId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'transactions',
          key: 'id'
        }
      },
      winningTransactionId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'transactions',
          key: 'id'
        }
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false
      }
    });

    // 添加索引
    await queryInterface.addIndex('dice_bets', ['userId']);
    await queryInterface.addIndex('dice_bets', ['createdAt']);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('dice_bets');
  }
}; 