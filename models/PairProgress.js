'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PairProgress extends Model {
    static associate(models) {
      PairProgress.belongsTo(models.PairSession, { foreignKey: 'session_id' });
    }
  }
  PairProgress.init({
    progress_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    session_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'pair_sessions', key: 'session_id' }
    },
    code: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    language: DataTypes.STRING(50),
    last_updated: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'PairProgress',
    tableName: 'pair_progress',
    timestamps: false
  });
  return PairProgress;
};