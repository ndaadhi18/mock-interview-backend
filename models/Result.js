'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Result extends Model {
    static associate(models) {
      Result.belongsTo(models.Interview, { foreignKey: 'interview_id' });
    }
  }
  Result.init({
    result_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    interview_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'interviews', key: 'interview_id' }
    },
    coding_score: {
      type: DataTypes.INTEGER,
      validate: { min: 0, max: 100 }
    },
    interview_score: {
      type: DataTypes.INTEGER,
      validate: { min: 0, max: 100 }
    },
    overall_score: {
      type: DataTypes.INTEGER,
      validate: { min: 0, max: 100 }
    },
    llm_feedback: DataTypes.TEXT,
    professor_feedback: DataTypes.TEXT,
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'Result',
    tableName: 'results',
    timestamps: false,
    indexes: [
      { fields: ['interview_id'] }
    ]
  });
  return Result;
};