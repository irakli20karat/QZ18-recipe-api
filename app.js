var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var db = require('./db')
require('dotenv').config();

var categoryRouter = require('./routes/categoryRoutes');
var recipeRouter = require('./routes/recipeRoutes');

var app = express();
db();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/category', categoryRouter);
app.use('/recipes', recipeRouter);

module.exports = app;
