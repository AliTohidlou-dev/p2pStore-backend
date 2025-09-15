const express = require('express');
const userController = require('../user.controller');
const usersRouter=express.Router();
usersRouter.get('/my-profile',userController.myProfile)
module.exports=usersRouter;