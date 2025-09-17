/**
 * @swagger
 * tags:
 *   - name: Option
 *     description: Option model and routs
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     CreateOption:
 *       type: object
 *       required:
 *         - title
 *         - key
 *         - type
 *         - category
 *       properties:
 *         title:
 *           type: string
 *           example: title of option
 *         key:
 *           type: string
 *           example: color
 *         type:
 *           type: string
 *           enum: ["String", "Number", "Array", "Boolean"]
 *         placeHolder:
 *           type: string
 *           example: description for option
 *         category:
 *           type: string
 *           format: objectId
 *         required:
 *           type: boolean
 *           default: false
 *         enumValues:
 *           type: array
 *           items:
 *             type: string
 *             example: 'red'
 */
/**
 * @swagger
 * /option/create-option:
 *   post:
 *     summary: create option for post
 *     tags:
 *       - Option
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CreateOption'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOption'
 *     responses:
 *       200:
 *         description: success
 *       409:
 *         description: failed
 *       500:
 *         description: failed
 */
/**
 * @swagger
 * /option/create-option/{optionId}:
 *   put:
 *     summary: updated option
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: optionId
 *         type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CreateOption'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOption'
 *     responses:
 *       200:
 *         description: success
 */
/**
 * @swagger
 * /option/by-category/{categoryId}:
 *   get:
 *     summary: get all options
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         type: string
 *     responses:
 *       200:
 *         description: success
 *       404:
 *         description: failed
 */
/**
 * @swagger
 * /option/by-slug/{slug}:
 *   get:
 *     summary: get option by slug
 *     tags:
 *       - Option
 *     parameters:
 *       - in : path
 *         name: slug
 *         type: string
 *     responses:
 *       200:
 *         description: success
 *       404:
 *         description: failed
 */
/**
 * @swagger
 * /option/{optionId}:
 *   get:
 *     summary: get option by id
 *     tags:
 *       - Option
 *     parameters:
 *       - in : path
 *         name: optionId
 *         type: string
 *     responses:
 *       200:
 *         description: success
 *       404:
 *         description: failed
 */
/**
 * @swagger
 * /option/{optionId}:
 *   delete:
 *     summary: delete option
 *     tags:
 *       - Option
 *     parameters:
 *       - in: path
 *         name: optionId
 *         type: string
 *     responses:
 *       200:
 *         description: success
 */
/**
 * @swagger
 * /option/:
 *   get:
 *     summary: get all options
 *     tags:
 *       - Option
 *     responses:
 *       200:
 *         description: success
 *       404:
 *         description: failed
 */
