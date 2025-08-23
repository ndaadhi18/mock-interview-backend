'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Submission extends Model {
    static associate(models) {
      Submission.belongsTo(models.User, { foreignKey: 'student_id' });
      Submission.belongsTo(models.Question, { foreignKey: 'question_id' });
      Submission.belongsTo(models.InterviewQuestion, { foreignKey: 'interview_question_id' });
    }
  }
  Submission.init({
    submission_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'user_id' }
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'questions', key: 'question_id' }
    },
    interview_question_id: {
      type: DataTypes.INTEGER,
      references: { model: 'interview_questions', key: 'interview_question_id' }
    },
    code: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    language: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    passed_test_cases: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    total_test_cases: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    status: {
      type: DataTypes.STRING(20),
      defaultValue: 'pending',
      validate: { isIn: [['pending', 'running', 'accepted', 'failed']] }
    },
    submitted_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Submission',
    tableName: 'submissions',
    timestamps: false,
    indexes: [
      { fields: ['student_id', 'question_id'] },
      { fields: ['interview_question_id'] },
      { fields: ['status'] }
    ]
  });
  return Submission;
};