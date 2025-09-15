/**
 * @swagger
 * tags:
 *   - name: Auth
 *     description: Auth Routes
 */
/**
 * @swagger
 * components:
 *   schemas:
 *     SendOtp:
 *       type: object
 *       required:
 *         - mobile
 *       properties:
 *         mobile:
 *           type: string
 *           example: "09123456789"
 *     CheckOtp:
 *       type: object
 *       required:
 *         - mobile
 *         - code
 *       properties:
 *         mobile:
 *           type: string
 *           example: "09123456789"
 *         code:
 *           type: string
 *           example: "123456"
 */
/**
 * @swagger
 * /auth/send-otp:
 *   post:
 *     summary: Login with OTP
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/SendOtp'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SendOtp'
 *     responses:
 *       200:
 *         description: OTP sent successfully
 *       400:
 *         description: Bad request
 */
/**
 * @swagger
 * /auth/check-otp:
 *   post:
 *     summary: check otp
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             $ref: '#/components/schemas/CheckOtp'
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CheckOtp'
 *     responses:
 *       200:
 *         description: OTP verify
 *       400:
 *         description: OTP failed
 */

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: logout from profile
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: success
 *       500:
 *         description: failed
 */