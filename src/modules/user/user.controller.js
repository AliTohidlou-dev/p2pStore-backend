const AppError = require("../../commons/errors/AppError");
const userMessage = require("./user.message");
const UserServices = require("./user.service");

class UserControllers {
  #UserServices;
  constructor() {
    this.#UserServices = UserServices;
  }
  myProfile = (req, res, next) => {
    try {
      const user =req.user;
      if(!user) throw new AppError({status:404, message:userMessage.userNotFound})
      res.status(200).json(user)
    } catch (error) {
      next(error)
    }
 }
}

module.exports = new UserControllers();
