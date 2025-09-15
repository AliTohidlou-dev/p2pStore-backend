const Users = require("./user.model");
const mongoose = require("mongoose");
class UserServices {
  #UserModel;
  constructor() {
    this.#UserModel = Users;
  }

}

module.exports = new UserServices();
