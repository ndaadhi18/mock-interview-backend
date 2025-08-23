'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Response extends Model {
    static associate(models) {
      // define association here
    }
  }
  Response.init({
    // define columns here
  }, {
    sequelize,
    modelName: 'Response',
  });
  return Response;
};
