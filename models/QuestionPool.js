'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class QuestionPool extends Model {
    static associate(models) {
      QuestionPool.belongsTo(models.User, {
        as: 'Professor',
        foreignKey: 'professor_id'
      });
      QuestionPool.belongsToMany(models.Question, {
        through: models.PoolQuestion,
        foreignKey: 'pool_id'
      });
      QuestionPool.hasMany(models.InterviewQuestion, {
        foreignKey: 'pool_id'
      });
    }
  }
  QuestionPool.init({
    pool_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    professor_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'user_id'
      },
      allowNull: false
    },
    pool_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    description: DataTypes.TEXT,
    difficulty_level: {
      type: DataTypes.STRING(20),
      validate: {
        isIn: [['easy', 'medium', 'hard']]
      }
    },
    category: {
      type: DataTypes.STRING(50),
      validate: {
        isIn: [['frontend', 'backend', 'fullstack', 'data_science', 'algorithms']]
      }
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    sequelize,
    modelName: 'QuestionPool',
    tableName: 'question_pools',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false
  });
  return QuestionPool;
};