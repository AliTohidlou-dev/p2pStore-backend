const Users = require("../user/user.model");
const { randomInt } = require("crypto");
const authMessage = require("./auth.message");
const jwt = require('jsonwebtoken');
const AppError = require("../../commons/errors/AppError");
class AuthServices {
  #UsersModel;
  constructor() {
    this.#UsersModel = Users;
  }
  sendOtp = async (mobile) => {
    const user = await this.#UsersModel.findOne({
      mobile,
    });
    if (!user) {
      const newUser = await this.#UsersModel.create({
        mobile,
        OTP: {
          otpCode: randomInt(10000, 99999),
          expiresIn: new Date(Date.now() + 1000 * 60 * 2),
        },
      });
      return {
        status: 200,
        message: authMessage.sendOTP,
      };
    }
    if (
      user.OTP &&
      user.OTP.otpCode &&
      user.OTP.expiresIn >= new Date(Date.now())
    ) {
      throw new AppError({status: 400, message:authMessage.otpExist})
    }
    user.OTP = {
      otpCode: randomInt(10000, 99999),
      expiresIn: new Date(Date.now() + 1000 * 60 * 2),
    };
    await user.save();
    return {
      status: 200,
      message: authMessage.sendOTP,
    };
  };
  checkOtp = async (mobile, code) => {
    const user = await this.#UsersModel.findOne({ mobile },{updatedAt:0,createdAt:0}); 
    if (!user.OTP || !user.OTP.otpCode) {
      throw new AppError({status: 404, message:authMessage.otpCodeNotFound})
    }
    if (user.OTP.expiresIn < new Date(Date.now())) {
      throw new AppError({status: 400, message: authMessage.expire})
    }
    if (String(user.OTP.otpCode). trim() !== String(code).trim()) {
      throw new AppError({status: 400, message: authMessage.wrong})
    }
    if (user.verification == false) user.verification = true;
    await user.save();
    const token = jwt.sign({mobile, id: user.id},process.env.JWT_TOKEN,{expiresIn:"1d"});
    return {
      status: 200,
      message: authMessage.login,
      token: token,
      user: {
        mobile,
        id:user.id
      }
    };
  };
}

module.exports = new AuthServices();
