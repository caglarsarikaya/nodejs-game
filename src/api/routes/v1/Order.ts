import { Router } from 'express';
import container from '../../../config/inversify';
import { OrderController } from '../../../controller/OrderController';
import { validate } from '../../../middleware/Validation';
import { orderLimitSchema, orderGetTypeSchema } from '../../../utils/validation/schema';
import { authenticateJWT } from '../../../middleware/AuthenticateJWT';

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management endpoints
 */

const router = Router();
const orderController = container.get<OrderController>(OrderController);

export default (app: Router): void => {
  app.use('/v1/order', authenticateJWT, router);

  /**
   * @swagger
   * /api/v1/order/create/{userId}:
   *   post:
   *     summary: Create limit order
   *     description: Create a new limit order for a user
   *     tags: [Orders]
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
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       201:
   *         description: Order created successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Invalid user ID or validation error
   *       401:
   *         description: Unauthorized
   */
  router.post('/create/:userId', validate(orderLimitSchema), orderController.createOrder);

  /**
   * @swagger
   * /api/v1/order/pending/{userId}:
   *   get:
   *     summary: Get pending orders
   *     description: Retrieve pending limit orders for a user
   *     tags: [Orders]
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
   *         description: Pending orders retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   *       400:
   *         description: Invalid user ID
   *       401:
   *         description: Unauthorized
   */
  router.get('/pending/:userId', orderController.getPendingOrders);

  /**
   * @swagger
   * /api/v1/order/cancel/{userId}/{orderId}:
   *   put:
   *     summary: Cancel order
   *     description: Cancel a specific order for a user
   *     tags: [Orders]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     responses:
   *       200:
   *         description: Order cancelled successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Invalid user ID or order ID
   *       401:
   *         description: Unauthorized
   */
  router.put('/cancel/:userId/:orderId', orderController.cancelOrder);

  /**
   * @swagger
   * /api/v1/order/partialprocess/{orderId}:
   *   put:
   *     summary: Process partial order
   *     description: Process a partial order with specified quantity
   *     tags: [Orders]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [quantity]
   *             properties:
   *               quantity:
   *                 type: integer
   *                 example: 50
   *                 description: Quantity to process
   *     responses:
   *       200:
   *         description: Order processed successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Invalid quantity or order ID
   *       401:
   *         description: Unauthorized
   */
  router.put('/partialprocess/:orderId', orderController.processPartialOrder);

  /**
   * @swagger
   * /api/v1/order/complete/{orderId}:
   *   put:
   *     summary: Complete order
   *     description: Mark an order as completed
   *     tags: [Orders]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Order ID
   *     responses:
   *       200:
   *         description: Order completed successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Invalid order ID
   *       401:
   *         description: Unauthorized
   */
  router.put('/complete/:orderId', orderController.completeOrder);

  /**
   * @swagger
   * /api/v1/order/history/{userId}:
   *   get:
   *     summary: Get order history
   *     description: Retrieve order history for a user with pagination and filtering
   *     tags: [Orders]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *           default: 1
   *         description: Page number
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Number of items per page
   *       - in: query
   *         name: orderType
   *         schema:
   *           type: string
   *           enum: [BUY, SELL]
   *         description: Filter by order type
   *       - in: query
   *         name: orderStates
   *         schema:
   *           type: array
   *           items:
   *             type: string
   *             enum: [PENDING, COMPLETED, CANCELLED]
   *         description: Filter by order states
   *     responses:
   *       200:
   *         description: Order history retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 orders:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Order'
   *                 pagination:
   *                   type: object
   *                   properties:
   *                     page:
   *                       type: integer
   *                     limit:
   *                       type: integer
   *                     total:
   *                       type: integer
   *       400:
   *         description: Invalid user ID or query parameters
   *       401:
   *         description: Unauthorized
   */
  router.get('/history/:userId', orderController.getOrderHistory);
};
