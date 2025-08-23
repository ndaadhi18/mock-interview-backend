'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Questions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      type: {
        type: Sequelize.ENUM('technical', 'behavioral'),
        allowNull: false
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      difficulty: {
        type: Sequelize.ENUM('easy', 'medium', 'hard'),
        allowNull: true // Nullable for behavioral questions
      },
      testCases: {
        type: Sequelize.JSONB,
        allowNull: true // Nullable for behavioral questions
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Questions');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Questions_type";');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_Questions_difficulty";');
  }
};
