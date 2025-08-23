'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.changeColumn('PerformanceMetrics', 'value', {
      type: Sequelize.TEXT,
      allowNull: false, // Keep the existing allowNull constraint
    });
  },

  async down (queryInterface, Sequelize) {
    // Revert the column type back to FLOAT.
    // WARNING: This might cause data loss if TEXT data was stored.
    await queryInterface.changeColumn('PerformanceMetrics', 'value', {
      type: Sequelize.FLOAT,
      allowNull: false,
    });
  }
};