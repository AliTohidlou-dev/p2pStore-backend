const { isValidObjectId, Types } = require("mongoose");
const AppError = require("../../commons/errors/AppError");
const Category = require("../category/category.model");
const optionMessage = require("./option.message");
const Option = require("./option.model");

class OptionServices {
  #optionModel;
  #categoryModel;
  constructor() {
    this.#optionModel = Option;
    this.#categoryModel = Category;
  }
  getAllOptions = async () => {
    const options = await this.#optionModel
      .find({}, {}, { sort: { _id: -1 } })
      .populate([{ path: "category", select: { name: 1, slug: 1, _id: 0 } }])
      .lean();
    if (!options)
      throw new AppError({ status: 404, message: optionMessage.notFound });
    return {
      status: 200,
      message: optionMessage.success,
      options,
    };
  };
  getOptionsByCategory = async (categoryId) => {
    await this.checkId(categoryId);
    const options = await this.#optionModel.find(
      { category: categoryId },
      {},
      { sort: { _id: -1 } }
    );
    if (!options.length) {
      throw new AppError({ status: 404, message: optionMessage.notFound });
    }
    return {
      status: 200,
      message: optionMessage.success,
      options,
    };
  };
  getOptionBySlug = async (slug) => {
    const option = await this.#optionModel.aggregate([
      {
        $lookup: {
          from: "categories",
          localField: "category",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $unwind: "$category",
      },
      {
        $addFields: {
          categorySlug: "$category.slug",
          categoryName: "$category.name",
          categoryIcon: "$category.icon",
        },
      },
      {
        $project: {
          _id: 0,
          category: 0,
          createdAt: 0,
          updatedAt: 0,
        },
      },
      {
        $match: {
          categorySlug: slug,
        },
      },
    ]);
    if (!option.length)
      throw new AppError({ status: 404, message: optionMessage.notFound });
    return {
      status: 200,
      message: optionMessage.success,
      option,
    };
  };
  getOptionById = async (optionId) => {
    await this.checkId(optionId);
    const option = await this.#optionModel.findById(optionId, { _id: 0 });
    if (!option)
      throw new AppError({ status: 404, message: optionMessage.notFound });
    return {
      status: 200,
      message: optionMessage.success,
      option,
    };
  };
  deleteOptionById = async (optionId) => {
    await this.checkId(optionId);
    const deletedOption = await this.#optionModel.deleteOne({ _id: optionId });
    if(deletedOption.deletedCount===0) throw new AppError({status: 404, message: optionMessage.notFound})
    return {
      status: 200,
      message: optionMessage.success,
    };
  };
  createOption = async (categoryOptionDto) => {
    await this.checkCategoryOption(categoryOptionDto);
    const { title, key, type, placeHolder, category, required, enumValues } =
      categoryOptionDto;
    await this.checkKey({ key, categoryId: category });
    let finalEnum = [];
    if (["String", "Number", "Array"].includes(type))
      finalEnum =
        typeof enumValues === "string" ? enumValues.split(",") : enumValues;
    const isRequired = String(required).toLowerCase() === "true";
    await this.#optionModel.create({
      title,
      key,
      type,
      placeHolder,
      category,
      required: isRequired,
      enumValues: [...new Set(finalEnum)] || [],
    });
    return {
      status: 200,
      message: optionMessage.success,
    };
  };
  updateOption = async (optionId, categoryOptionDto) => {
    await this.checkId(optionId);
    const option = await this.#optionModel.findById(optionId);
    if (!option)
      throw new AppError({ status: 404, message: optionMessage.notFound });
    const { title, key, type, placeHolder, category, required, enumValues } =
      categoryOptionDto;
    await this.checkKey(key, category);
    let finalEnum = [];
    if (["String", "Number", "Array"].includes(type))
      finalEnum =
        typeof enumValues === "string" ? enumValues.split(",") : enumValues;
    const isRequired = String(required).toLowerCase() === "true";
    await this.#optionModel.updateOne(
      { _id: optionId },
      {
        $set: {
          title: title ? title : option.title,
          key: key ? key : option.key,
          type: type ? type : option.type,
          placeHolder: placeHolder ? placeHolder : option.placeHolder,
          category: category ? category : option.category,
          required:
            typeof required !== "undefined" ? isRequired : option.required,
          enumValues: finalEnum ? [...new Set(finalEnum)] : option.enumValues,
        },
      }
    );
    return {
      status: 200,
      message: optionMessage.success,
    };
  };

  checkCategoryOption = async (categoryOptionDto) => {
    const { title, key, type, category } = categoryOptionDto;
    if (!title || !key || !type || !category)
      throw new AppError({ status: 400, message: optionMessage.required });
    if (!isValidObjectId(category))
      throw new AppError({ status: 404, message: optionMessage.invalid });
    const categoryItem = await this.#categoryModel.findById(category);
    if (!categoryItem)
      throw new AppError({ status: 404, message: optionMessage.invalid });
  };
  checkKey = async ({ key, categoryId }) => {
    const category = await this.#optionModel.findOne({
      key,
      category: categoryId,
    });
    if (category)
      throw new AppError({ status: 409, message: optionMessage.exist });
  };
  checkId = async (id) => {
    if (!isValidObjectId(id))
      throw new AppError({ status: 404, message: optionMessage.invalid });
  };
}

module.exports = new OptionServices();
