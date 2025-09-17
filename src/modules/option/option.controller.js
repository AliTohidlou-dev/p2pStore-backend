const optionService = require("./option.service");

class OptionControllers {
  #OptionServices;
  constructor() {
    this.#OptionServices = optionService;
  }
  getAllOptions = async (req, res, next) => {
    try {
      const options = await this.#OptionServices.getAllOptions();
      res.status(options.status).json(options);
    } catch (error) {
      next(error);
    }
  };
  getOptionsByCategory = async (req, res, next) => {
    try {
      const { categoryId } = req.params;
      const options = await this.#OptionServices.getOptionsByCategory(
        categoryId
      );
      return res.status(options.status).json(options);
    } catch (error) {
      next(error);
    }
  };
  getOptionBySlug = async (req, res, next) => {
    try {
      const { slug } = req.params;
      const option = await this.#OptionServices.getOptionBySlug(slug);
      res.status(option.status).json(option);
    } catch (error) {
      next(error);
    }
  };
  getOptionById = async (req, res, next) => {
    try {
      const { optionId } = req.params;
      const option = await this.#OptionServices.getOptionById(optionId);
      res.status(option.status).json(option);
    } catch (error) {
      next(error);
    }
  };
  deleteOptionById = async (req, res, next) => {
    try {
      const { optionId } = req.params;
      const result = await this.#OptionServices.deleteOptionById(optionId);
      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
  createOption = async (req, res, next) => {
    try {
      const { title, key, type, placeHolder, category, required, enumValues } =
        req.body;
      const createOption = await this.#OptionServices.createOption({
        title,
        key: key.trim().toLowerCase().replace(/\s+/g, "_"),
        type,
        placeHolder,
        category,
        required,
        enumValues,
      });
      return res.status(createOption.status).json({
        status: createOption.status,
        message: createOption.message,
      });
    } catch (error) {
      next(error);
    }
  };
  updateOption = async (req, res, next) => {
    try {
      const { optionId } = req.params;
      const { title, key, type, placeHolder, category, required, enumValues } =
        req.body;
      const updatedOption = await this.#OptionServices.updateOption(optionId, {
        title,
        key: key.trim().toLowerCase().replace(/\s+/g, "-"),
        type,
        placeHolder,
        category,
        required,
        enumValues,
      });
      return res.status(updatedOption.status).json(updatedOption);
    } catch (error) {
      next(error);
    }
  };
}
module.exports = new OptionControllers();
