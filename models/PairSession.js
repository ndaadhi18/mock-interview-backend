'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PairSession extends Model {
    static associate(models) {
      PairSession.belongsTo(models.Question, { foreignKey: 'question_id' });
      PairSession.belongsTo(models.User, { as: 'Student1', foreignKey: 'student1_id' });
      PairSession.belongsTo(models.User, { as: 'Student2', foreignKey: 'student2_id' });
      PairSession.hasMany(models.PairProgress, { foreignKey: 'session_id' });
    }
  }
  PairSession.init({
    session_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'questions', key: 'question_id' }
    },
    student1_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'user_id' }
    },
    student2_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'users', key: 'user_id' }
    },
    status: {
      type: DataTypes.STRING(20),
      defaultValue: 'active',
      validate: { isIn: [['active', 'ended']] }
    },
    started_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    ended_at: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'PairSession',
    tableName: 'pair_sessions',
    timestamps: false
  });
  return PairSession;
};