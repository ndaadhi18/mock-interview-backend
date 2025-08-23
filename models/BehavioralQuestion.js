'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BehavioralQuestion extends Model {
    static associate(models) {
      // No associations needed for this standalone table
    }
  }
  BehavioralQuestion.init({
    behavioral_question_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    question_text: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    difficulty: {
      type: DataTypes.STRING(20),
      validate: { isIn: [['easy', 'medium', 'hard']] }
    },
    category: DataTypes.STRING(50),
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'BehavioralQuestion',
    tableName: 'behavioral_questions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });
  return BehavioralQuestion;
};