'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Question extends Model {
    static associate(models) {
      Question.hasMany(models.TestCase, {
        foreignKey: 'question_id'
      });
      Question.hasMany(models.Solution, {
        foreignKey: 'question_id'
      });
      Question.hasMany(models.InterviewQuestion, {
        foreignKey: 'question_id'
      });
      Question.hasMany(models.Submission, {
        foreignKey: 'question_id'
      });
      Question.belongsToMany(models.QuestionPool, {
        through: models.PoolQuestion,
        foreignKey: 'question_id'
      });
    }
  }
  Question.init({
    question_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    problem_statement: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    difficulty: {
      type: DataTypes.STRING(20),
      validate: {
        isIn: [['easy', 'medium', 'hard']]
      }
    },
    category: {
      type: DataTypes.STRING(50),
      validate: {
        isIn: [['algorithm', 'data_structure', 'frontend', 'backend', 'database', 'system_design']]
      }
    },
    example_input1: DataTypes.TEXT,
    example_output1: DataTypes.TEXT,
    example_input2: DataTypes.TEXT,
    example_output2: DataTypes.TEXT,
    constraints: DataTypes.TEXT,
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Question',
    tableName: 'questions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false // No updated_at in your schema
  });
  return Question;
};