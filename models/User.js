'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Define associations here
      User.hasMany(models.Interview, { 
        as: 'ProfessorInterviews', 
        foreignKey: 'professor_id' 
      });
      User.hasMany(models.Interview, { 
        as: 'StudentInterviews', 
        foreignKey: 'student_id' 
      });
      User.hasOne(models.Profile, {
        foreignKey: 'user_id'
      });
      User.hasMany(models.Submission, {
        foreignKey: 'student_id'
      });
      // If you end up creating PairSessions, you'll need these:
      User.hasMany(models.PairSession, {
        as: 'Student1Sessions',
        foreignKey: 'student1_id'
      });
      User.hasMany(models.PairSession, {
        as: 'Student2Sessions',
        foreignKey: 'student2_id'
      });
    }
  }
  User.init({
    user_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    username: {
      type: DataTypes.STRING(50),
      unique: true,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      unique: true,
      allowNull: false
    },
    password_hash: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    role: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: {
        isIn: [['student', 'professor']]
      }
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
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });
  return User;
};