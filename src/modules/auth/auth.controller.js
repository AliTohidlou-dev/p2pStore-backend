const cookiesName = require("../../commons/messages/cookiesName.enum");
const authMessage = require("./auth.message");
const authService = require("./auth.service");

class AuthControllers {
  #AuthServices;
  constructor() {
    this.#AuthServices = authService;
  }
  sendOtp = async (req, res, next) => {
    try {
      const sendOtp = await this.#AuthServices.sendOtp(req.body.mobile);
      res.status(sendOtp.status).json(sendOtp);
    } catch (error) {
      next(error);
    }
  };
  checkOtp = async (req, res, next) => {
    try {
      const checkOtp = await this.#AuthServices.checkOtp(
        req.body.mobile,
        req.body.code
      );
      res.cookie(cookiesName.AccessToken, checkOtp.token, {
        httpOnly: true,
        secure: false,
        signed: true,
        sameSite: "none",
        maxAge: 1000 * 60 * 60 * 24,
      });
      return res.status(checkOtp.status).json({
        message: checkOtp.message,
        user: checkOtp.user,
      });
    } catch (error) {
      next(error);
    }
  };
  logout = (req, res, next) => {
    try {
      res.clearCookie(cookiesName.AccessToken, { signed: true });
      req.user=null;
      return res.status(200).json({
        message: authMessage.logout,
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = new AuthControllers();
