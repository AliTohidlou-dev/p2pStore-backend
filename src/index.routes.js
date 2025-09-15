const express = require('express');
const usersRouter = require('./modules/user/route');
const authRouter = require('./modules/auth/routes');
const isAuth = require('./commons/guard/isAuth.guard');
const categoryRouter = require('./modules/category/route');
const optionRouter = require('./modules/option/routes');
const allRouters=express.Router();
allRouters.use('/auth', authRouter)
allRouters.use('/users', isAuth, usersRouter);
allRouters.use('/category', isAuth, categoryRouter);
allRouters.use('/option', isAuth,optionRouter);
module.exports=allRouters;