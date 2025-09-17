const { isValidObjectId } = require("mongoose");
const categoryMessage = require("./category.message");
const Category = require("./category.model");
const AppError = require("../../commons/errors/AppError");
const Option = require("../option/option.model");

class CategoryServices {
  #CategoryModel;
  #OptionModel;
  constructor() {
    this.#CategoryModel = Category;
    this.#OptionModel = Option;
  }
  getCategories = async () => {
    const categories = await this.#CategoryModel.find({ parent: null });
    if (!categories.length) {
      throw new AppError({
        status: 404,
        message: categoryMessage.categoriesNotFound,
      });
    }
    return {
      status: 200,
      message: categoryMessage.getCategoriesSuccess,
      categories,
    };
  };
  createCategory = async (categoryDto) => {
    await this.checkCategory(categoryDto);
    const { name, slug, icon, parent } = categoryDto;
    if (!name || !slug || !icon)
      throw new AppError({ status: 400, message: categoryMessage.required });
    let parents = [];
    if (parent && isValidObjectId(parent)) {
      const existingParent = await this.#CategoryModel.findOne({ _id: parent });
      if (!existingParent) {
        throw new AppError({
          status: 404,
          message: categoryMessage.parentNotExist,
        });
      }
      parents = [
        ...new Set(
          [parent].concat(existingParent.parents.map((id) => id.toString()))
        ),
      ];
    }

    const newCategory = await this.#CategoryModel.create({
      name,
      slug,
      icon,
      parent,
      parents,
    });
    return {
      status: 201,
      message: categoryMessage.createSuccessfully,
      category: newCategory,
    };
  };
  deleteCategory = async (categoryId) => {
    await this.checkId(categoryId);
    const deletedOption = await this.#OptionModel.deleteMany({
      category: categoryId,
    });
    if (deletedOption.deletedCount === 0)
      throw new AppError({
        status: 404,
        message: categoryMessage.categoriesNotFound,
      });
    const deletedCategory = await this.#CategoryModel.deleteOne({
      _id: categoryId,
    });
    if (deletedCategory.deletedCount === 0)
      throw new AppError({
        status: 404,
        message: categoryMessage.categoriesNotFound,
      });
    return {
      status: 200,
      message: categoryMessage.delete,
    };
  };
  checkCategory = async (categoryDto) => {
    const { name, slug, parent } = categoryDto;
    const existCategory = await this.#CategoryModel.findOne({
      $or: [{ name }, { slug }],
    });
    if (existCategory)
      throw new AppError({ status: 409, message: categoryMessage.exist });
    if (parent && isValidObjectId(parent)) {
      const category = await this.#CategoryModel.findOne({ _id: parent });
      if (!category)
        throw new AppError({
          status: 404,
          message: categoryMessage.parentNotExist,
        });
    }
  };
  checkId = async (id) => {
    if (!isValidObjectId(id))
      throw new AppError({
        status: 404,
        message: categoryMessage.categoriesNotFound,
      });
  };
}

module.exports = new CategoryServices();
