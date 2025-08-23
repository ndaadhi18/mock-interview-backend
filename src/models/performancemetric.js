'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PerformanceMetric extends Model {
    static associate(models) {
      // define association here
      PerformanceMetric.belongsTo(models.InterviewSession, {
        foreignKey: 'interviewSessionId',
        onDelete: 'CASCADE',
      });
      PerformanceMetric.belongsTo(models.User, {
        foreignKey: 'userId',
        onDelete: 'CASCADE',
      });
    }
  }
  PerformanceMetric.init({
    interviewSessionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    metricType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    value: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'PerformanceMetric',
  });
  return PerformanceMetric;
};
