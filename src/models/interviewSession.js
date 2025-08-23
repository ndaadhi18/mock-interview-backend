'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class InterviewSession extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      InterviewSession.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user'
      });
    }
  }
  InterviewSession.init({
    userId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    scheduledAt: DataTypes.DATE,
    status: DataTypes.ENUM('scheduled', 'ongoing', 'completed', 'canceled')
  }, {
    sequelize,
    modelName: 'InterviewSession',
  });
  return InterviewSession;
};