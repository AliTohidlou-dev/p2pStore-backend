const categoryServices = require("./category.service");

class CategoryControllers {
  #CategoryServices;
  constructor() {
    this.#CategoryServices = categoryServices;
  }
  createCategory = async (req, res, next) => {
    try {
      const { name, slug, icon, parent } = req.body;
      const createCategory = await this.#CategoryServices.createCategory({
        name,
        slug: slug.trim().toLowerCase().replace(/\s+/g, "-"),
        icon,
        parent,
      });
      res.status(createCategory.status).json({
        message: createCategory.message,
        category: createCategory.category,
      });
    } catch (error) {
      next(error);
    }
  };
  deleteCategory = async (req, res, next) => {
    try {
      const { categoryId } = req.params
      const deletedCategory = await this.#CategoryServices.deleteCategory(categoryId)
      res.status(deletedCategory.status).json(deletedCategory)
    } catch (error) {
      next(error)
    }
  }
  getCategories = async (req, res, next) => {
    try {
      const categories = await this.#CategoryServices.getCategories();
      return res.status(categories.status).json({
        status: categories.status,
        message: categories.message,
        categories: categories.categories,
      });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = new CategoryControllers();
