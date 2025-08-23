'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Solution extends Model {
    static associate(models) {
      Solution.belongsTo(models.Question, { foreignKey: 'question_id' });
    }
  }
  Solution.init({
    solution_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'questions', key: 'question_id' }
    },
    language: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    code: {
      type: DataTypes.TEXT,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Solution',
    tableName: 'solutions',
    timestamps: false
  });
  return Solution;
};