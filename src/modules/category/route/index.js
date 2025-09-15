const express = require("express");
const categoryControllers = require("../category.controller");
const categoryRouter = express.Router();
categoryRouter.post('/create-category',categoryControllers.createCategory)
 categoryRouter.get('/get-categories',categoryControllers.getCategories)
module.exports = categoryRouter;
