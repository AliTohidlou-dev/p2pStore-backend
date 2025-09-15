const express = require("express");
const authController = require("../auth.controller");
const authRouter = express.Router();
authRouter.post('/send-otp',authController.sendOtp);
authRouter.post('/check-otp',authController.checkOtp);
authRouter.post('/logout',authController.logout);
module.exports = authRouter;
