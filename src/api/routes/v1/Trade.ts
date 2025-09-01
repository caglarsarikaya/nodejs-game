import { Router } from 'express';
import { TradeController } from '../../../controller/TradeController';
import container from '../../../config/inversify';
import { tradeMarketSchema, tradeLimitSchema, tradeGetTypeSchema } from '../../../utils/validation/schema';
import { validate } from '../../../middleware/Validation';
import { authenticateJWT } from '../../../middleware/AuthenticateJWT';

/**
 * @swagger
 * tags:
 *   name: Trades
 *   description: Trade execution endpoints
 */

const router = Router();
const tradeController = container.get<TradeController>(TradeController);

export default (app: Router): void => {
  app.use('/v1/trade', authenticateJWT, router);

  /**
   * @swagger
   * /api/v1/trade/market/buy/{userId}:
   *   post:
   *     summary: Buy market order
   *     description: Execute a market buy order
   *     tags: [Trades]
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
   *             required: [share_id, quantity]
   *             properties:
   *               share_id:
   *                 type: integer
   *                 example: 1
   *               quantity:
   *                 type: integer
   *                 example: 100
   *     responses:
   *       200:
   *         description: Market buy order executed successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Trade'
   *       400:
   *         description: Validation error or insufficient funds
   *       401:
   *         description: Unauthorized
   */
  router.post('/market/buy/:userId', validate(tradeMarketSchema), tradeController.buyMarket);

  /**
   * @swagger
   * /api/v1/trade/market/sell/{userId}:
   *   post:
   *     summary: Sell market order
   *     description: Execute a market sell order
   *     tags: [Trades]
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
   *             required: [share_id, quantity]
   *             properties:
   *               share_id:
   *                 type: integer
   *                 example: 1
   *               quantity:
   *                 type: integer
   *                 example: 100
   *     responses:
   *       200:
   *         description: Market sell order executed successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Trade'
   *       400:
   *         description: Validation error or insufficient shares
   *       401:
   *         description: Unauthorized
   */
  router.post('/market/sell/:userId', validate(tradeMarketSchema), tradeController.sellMarket);

  /**
   * @swagger
   * /api/v1/trade/limit/buy/{userId}:
   *   post:
   *     summary: Buy limit order
   *     description: Execute a limit buy order at specified price
   *     tags: [Trades]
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
   *             required: [shareId, price, quantity]
   *             properties:
   *               shareId:
   *                 type: integer
   *                 example: 1
   *               price:
   *                 type: number
   *                 format: decimal
   *                 example: 195.89
   *               quantity:
   *                 type: integer
   *                 example: 100
   *     responses:
   *       200:
   *         description: Limit buy order executed successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Trade'
   *       400:
   *         description: Validation error
   *       401:
   *         description: Unauthorized
   */
  router.post('/limit/buy/:userId', validate(tradeLimitSchema), tradeController.buyLimit);

  /**
   * @swagger
   * /api/v1/trade/limit/sell/{userId}:
   *   post:
   *     summary: Sell limit order
   *     description: Execute a limit sell order at specified price
   *     tags: [Trades]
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
   *             required: [shareId, price, quantity]
   *             properties:
   *               shareId:
   *                 type: integer
   *                 example: 1
   *               price:
   *                 type: number
   *                 format: decimal
   *                 example: 195.89
   *               quantity:
   *                 type: integer
   *                 example: 100
   *     responses:
   *       200:
   *         description: Limit sell order executed successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Trade'
   *       400:
   *         description: Validation error
   *       401:
   *         description: Unauthorized
   */
  router.post('/limit/sell/:userId', validate(tradeLimitSchema), tradeController.sellLimit);

  /**
   * @swagger
   * /api/v1/trade/market/history/{userId}:
   *   get:
   *     summary: Get trade history
   *     description: Retrieve market trade history for a user with pagination and filtering
   *     tags: [Trades]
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
   *         description: Page number for pagination
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *           default: 10
   *         description: Number of items per page
   *       - in: query
   *         name: tradeType
   *         schema:
   *           type: string
   *           enum: [BUY, SELL]
   *         description: Filter trades by type (BUY or SELL)
   *     responses:
   *       200:
   *         description: Trade history retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 data:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Trade'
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
   *         description: Invalid query parameters
   *       401:
   *         description: Unauthorized
   */
  router.get('/market/history/:userId', tradeController.getMarketTrades);
};
