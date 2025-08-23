'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PoolQuestion extends Model {
    static associate(models) {
      // This is a junction table, associations are handled through Question and QuestionPool
    }
  }
  PoolQuestion.init({
    pool_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: 'question_pools',
        key: 'pool_id'
      }
    },
    question_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: 'questions',
        key: 'question_id'
      }
    },
    added_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'PoolQuestion',
    tableName: 'pool_questions',
    timestamps: false,
    indexes: [
      {
        unique: true,
        fields: ['pool_id', 'question_id']
      }
    ]
  });
  return PoolQuestion;
};