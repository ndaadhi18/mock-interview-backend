'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Interview extends Model {
    static associate(models) {
      Interview.belongsTo(models.User, { as: 'Professor', foreignKey: 'professor_id' });
      Interview.belongsTo(models.User, { as: 'Student', foreignKey: 'student_id' });
      Interview.hasMany(models.InterviewQuestion, { foreignKey: 'interview_id' });
      Interview.hasMany(models.Submission, { foreignKey: 'interview_id' });
      Interview.hasOne(models.Result, { foreignKey: 'interview_id' });
    }
  }
  Interview.init({
    interview_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    student_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'user_id' }
    },
    professor_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'user_id' }
    },
    scheduled_at: {
      type: DataTypes.DATE,
      allowNull: false
    },
    started_at: DataTypes.DATE,
    ended_at: DataTypes.DATE,
    overall_score: DataTypes.INTEGER,
    overall_feedback: DataTypes.TEXT,
    status: {
      type: DataTypes.STRING(20),
      defaultValue: 'scheduled',
      validate: { isIn: [['scheduled', 'in_progress', 'completed', 'cancelled']] }
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Interview',
    tableName: 'interviews',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      { fields: ['student_id'] },
      { fields: ['professor_id'] },
      { fields: ['student_id', 'professor_id'] }
    ]
  });
  return Interview;
};