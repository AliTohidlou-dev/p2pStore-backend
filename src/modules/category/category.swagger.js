/**
 * @swagger
 * tags:
 *   - name: Category
 *     description: all categories routes
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateCategory:
 *       type: object
 *       required:
 *         - name
 *         - slug
 *         - icon
 *       properties:
 *         name:
 *           type: string
 *           example: name of category
 *         slug:
 *           type: string
 *           example: home property
 *         icon:
 *           type: string
 *           example: home
 *         parent:
 *           type: string
 *           format: objectId
 */

/**
 * @swagger
 * /category/create-category:
 *   post:
 *     summary: create category
 *     tags:
 *       - Category
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CreateCategory'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCategory'
 *     responses:
 *       200:
 *         description: success
 *       404:
 *         description: notfound
 *       409:
 *         description: failed
 *       500:
 *         description: failed     
 */
/**
 * @swagger
 * /category/{categoryId}:
 *   delete:
 *     summary: delete category
 *     tags:
 *       - Category
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         type: string
 *     responses:
 *       200:
 *         description: success
 */
/**
 * @swagger
 * /category/get-categories:
 *   get:
 *     summary: get all categories
 *     tags:
 *       - Category
 *     responses:
 *       200:
 *         description: success
 *       404:
 *         description: failed
 * 
 */