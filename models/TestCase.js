'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TestCase extends Model {
    static associate(models) {
      TestCase.belongsTo(models.Question, { foreignKey: 'question_id' });
    }
  }
  TestCase.init({
    test_case_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    question_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'questions', key: 'question_id' }
    },
    input: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    expected_output: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    is_hidden: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    sequelize,
    modelName: 'TestCase',
    tableName: 'test_cases',
    timestamps: false
  });
  return TestCase;
};