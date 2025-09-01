import { Router } from 'express';
import { UserController } from '../../../controller/UserController'; // Ensure the casing matches the actual file name
import container from '../../../config/inversify';
import { validate } from '../../../middleware/Validation';
import { updateUserDetailsSchema } from '../../../utils/validation/schema';
import { authenticateJWT } from '../../../middleware/AuthenticateJWT';

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints
 */

const router = Router();
const userController = container.get<UserController>(UserController);

export default (app: Router): void => {
  app.use('/v1/user', authenticateJWT, router);

  /**
   * @swagger
   * /api/v1/user/portfolio/{userId}:
   *   get:
   *     summary: Get user portfolio
   *     description: Retrieve portfolio information for a specific user
   *     tags: [Users]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *     responses:
   *       200:
   *         description: Portfolio retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 portfolio:
   *                   $ref: '#/components/schemas/Portfolio'
   *                 holdings:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/PortfolioHolding'
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: User not found
   */
  router.get('/portfolio/:userId', userController.getUserPortfolio);

  /**
   * @swagger
   * /api/v1/user/balance/{userId}:
   *   get:
   *     summary: Get user balance
   *     description: Retrieve current balance for a specific user
   *     tags: [Users]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *     responses:
   *       200:
   *         description: Balance retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 balance:
   *                   type: number
   *                   format: decimal
   *                   example: 50000.00
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: User not found
   */
  router.get('/balance/:userId', userController.getUserBalance);

  /**
   * @swagger
   * /api/v1/user/{userId}:
   *   put:
   *     summary: Update user details
   *     description: Update user information (username, email)
   *     tags: [Users]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               username:
   *                 type: string
   *                 example: 'john_trader_updated'
   *               email:
   *                 type: string
   *                 format: email
   *                 example: 'john.updated@email.com'
   *     responses:
   *       200:
   *         description: User updated successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/User'
   *       400:
   *         description: Validation error
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: User not found
   */
  router.put('/:userId', validate(updateUserDetailsSchema), userController.updateUserDetails);

  /**
   * @swagger
   * /api/v1/user:
   *   get:
   *     summary: Get all users
   *     description: Retrieve list of all users in the system
   *     tags: [Users]
   *     security:
   *       - bearerAuth: []
   *     responses:
   *       200:
   *         description: Users retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/User'
   *       401:
   *         description: Unauthorized
   */
  router.get('/', userController.getAllUsers);

  /**
   * @swagger
   * /api/v1/user/{userId}:
   *   get:
   *     summary: Get user by ID
   *     description: Retrieve a specific user by their ID
   *     tags: [Users]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *     responses:
   *       200:
   *         description: User retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/User'
   *       400:
   *         description: Invalid user ID
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: User not found
   */
  router.get('/:userId', userController.getUserById);
};
