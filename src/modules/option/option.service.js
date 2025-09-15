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
    const options = await this.#optionModel.find({},{},{sort: {_id:-1}}).populate([{path: 'category',select: {name:1, slug:1, _id:0}}]).lean();
    if (!options)
      throw new AppError({ status: 404, message: optionMessage.notFound });
    return {
      status: 200,
      message: optionMessage.success,
      options,
    };
  };
  getOptionsByCategory = async (categoryId) => {
    await this.checkId(categoryId)
    const options = await this.#optionModel.find({ category: categoryId },{},{sort: {_id:-1}});
    if (!options.length) {
      throw new AppError({ status: 404, message: optionMessage.notFound });
    }
    return {
      status: 200,
      message: optionMessage.success,
      options
    };
  };
  getOptionBySlug = async (slug) => {
    const option = await this.#optionModel.aggregate([
      {
        $lookup:{
          from:'categories',
          localField:'category',
          foreignField: '_id',
          as: 'category'
        }
      },{
        $unwind:'$category'
      },{
        $addFields:{
          categorySlug: '$category.slug',
          categoryName: '$category.name'
        }
      },{
        $project:{
          _id:0,
          category:0,
          createdAt:0,
          updatedAt:0
        }
      },{
        $match:{
          categorySlug: slug
        }
      }
    ]);
    if(!option.length) throw new AppError({status:404, message:optionMessage.notFound});
    return {
      status: 200,
      message: optionMessage.success,
      option
    }
  }
  getOptionById = async (optionId) => {
    await this.checkId(optionId)
    const option = await this.#optionModel.findById(optionId,{_id:0});
    if(!option) throw new AppError({status: 404, message: optionMessage.notFound});
    return{
      status:200,
      message: optionMessage.success,
      option
    }
  }
  createOption = async (categoryOptionDto) => {
    await this.checkCategoryOption(categoryOptionDto);
    const { title, key, type, placeHolder, category, enumValues } =
      categoryOptionDto;
    await this.checkKey({ key, categoryId: category });
    let finalEnum = [];
    if (["String", "Number", "Array"].includes(type))
      finalEnum =
        typeof enumValues === "string" ? enumValues.split(",") : enumValues;

    await this.#optionModel.create({
      title,
      key,
      type,
      placeHolder,
      category,
      enumValues: [...new Set(finalEnum)] || [],
    });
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
    if(!isValidObjectId(id)) throw new AppError({status: 404, message: optionMessage.invalid})
  }
}

module.exports = new OptionServices();
