const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();



const User = define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

})