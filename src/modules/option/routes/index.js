const express = require('express');
const optionController = require('../option.controller');
const optionRouter = express.Router();
optionRouter.get('/',optionController.getAllOptions)
optionRouter.get('/by-category/:categoryId',optionController.getOptionsByCategory);
optionRouter.get('/by-slug/:slug',optionController.getOptionBySlug);
optionRouter.get('/:optionId',optionController.getOptionById);
optionRouter.delete('/:optionId',optionController.deleteOptionById);
optionRouter.post('/create-option',optionController.createOption);
optionRouter.put('/create-option/:optionId',optionController.updateOption);
module.exports = optionRouter;