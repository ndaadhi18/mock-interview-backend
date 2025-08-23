'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Profile extends Model {
    static associate(models) {
      Profile.belongsTo(models.User, {
        foreignKey: 'user_id'
      });
    }
  }
  Profile.init({
    profile_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      references: {
        model: 'users',
        key: 'user_id'
      },
      allowNull: false
    },
    full_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    phone: DataTypes.STRING(20),
    roll_number: DataTypes.STRING(50),
    course: DataTypes.STRING(100),
    year_of_study: DataTypes.INTEGER,
    department: DataTypes.STRING(100),
    designation: DataTypes.STRING(100),
    track: {
      type: DataTypes.STRING(50),
      validate: {
        isIn: [['frontend', 'backend', 'fullstack', 'data_science', 'mobile']]
      }
    },
    skill_level: {
      type: DataTypes.STRING(20),
      defaultValue: 'beginner',
      validate: {
        isIn: [['beginner', 'intermediate', 'advanced']]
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
    modelName: 'Profile',
    tableName: 'profiles',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });
  return Profile;
};