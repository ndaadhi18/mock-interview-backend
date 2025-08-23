'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    static associate(models) {
      // define association here
    }
  }
  Question.init({
    type: DataTypes.ENUM('technical', 'behavioral'),
    content: DataTypes.TEXT,
    difficulty: DataTypes.ENUM('easy', 'medium', 'hard'),
    testCases: DataTypes.JSONB,
  }, {
    sequelize,
    modelName: 'Question',
  });
  return Question;
};
