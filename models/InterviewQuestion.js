'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class InterviewQuestion extends Model {
    static associate(models) {
      InterviewQuestion.belongsTo(models.Interview, { foreignKey: 'interview_id' });
      InterviewQuestion.belongsTo(models.Question, { foreignKey: 'question_id' });
      InterviewQuestion.belongsTo(models.QuestionPool, { foreignKey: 'pool_id' });
      InterviewQuestion.hasMany(models.Submission, { foreignKey: 'interview_question_id' });
    }
  }
  InterviewQuestion.init({
    interview_question_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    interview_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'interviews', key: 'interview_id' }
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'questions', key: 'question_id' }
    },
    pool_id: {
      type: DataTypes.INTEGER,
      references: { model: 'question_pools', key: 'pool_id' }
    },
    question_order: {
      type: DataTypes.INTEGER,
      defaultValue: 1
    },
    is_completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    score: {
      type: DataTypes.INTEGER,
      validate: { min: 0, max: 100 }
    },
    feedback: DataTypes.TEXT,
    time_spent: {
    type: DataTypes.INTEGER, // Store time in seconds
    comment: 'Time spent on question in seconds'
    },
    selection_reason: {
      type: DataTypes.STRING(50),
      validate: { isIn: [['initial', 'performance_based', 'adaptive', 'time_constraint', 'topic_weakness']] }
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'InterviewQuestion',
    tableName: 'interview_questions',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
    indexes: [
      { unique: true, fields: ['interview_id', 'question_id'] },
      { fields: ['interview_id'] },
      { fields: ['question_id'] },
      { fields: ['pool_id'] }
    ]
  });
  return InterviewQuestion;
};