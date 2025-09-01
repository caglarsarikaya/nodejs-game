import { Router } from 'express';
import container from '../../../config/inversify';
import { PriceController } from '../../../controller/PriceController';
import { validate } from '../../../middleware/Validation';
import { updateSharePriceSchema } from '../../../utils/validation/schema';
import { authenticateJWT } from '../../../middleware/AuthenticateJWT';

/**
 * @swagger
 * tags:
 *   name: Prices
 *   description: Share and price management endpoints
 */

const router = Router();
const priceController = container.get<PriceController>(PriceController);

export default (app: Router): void => {
  app.use('/v1/price', router);

  /**
   * @swagger
   * /api/v1/price:
   *   get:
   *     summary: Get all prices
   *     description: Retrieve all current prices
   *     tags: [Prices]
   *     responses:
   *       200:
   *         description: Shares retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Share'
   *       500:
   *         description: Internal server error
   */
  router.get('/', priceController.getShares);

  /**
   * @swagger
   * /api/v1/price/share:
   *   get:
   *     summary: Get specific share
   *     description: Retrieve a specific share by ID or symbol
   *     tags: [Prices]
   *     parameters:
   *       - in: query
   *         name: shareId
   *         schema:
   *           type: integer
   *         description: Share ID
   *       - in: query
   *         name: shareSymbol
   *         schema:
   *           type: string
   *         description: Share symbol (e.g., AAPL, GOOGL)
   *     responses:
   *       200:
   *         description: Share retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Share'
   *       400:
   *         description: Invalid query parameters
   *       404:
   *         description: Share not found
   */
  router.get('/share', priceController.getShare);

  /**
   * @swagger
   * /api/v1/price/{shareId}:
   *   get:
   *     summary: Get share price history
   *     description: Retrieve price history for a specific share
   *     tags: [Prices]
   *     parameters:
   *       - in: path
   *         name: shareId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Share ID
   *     responses:
   *       200:
   *         description: Price history retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/SharePrice'
   *       400:
   *         description: Invalid share ID
   *       404:
   *         description: Share not found
   */
  router.get('/:shareId', priceController.getSharePriceHistory);

  /**
   * @swagger
   * /api/v1/price/{shareId}:
   *   put:
   *     summary: Update share price
   *     description: Update the price of a specific share
   *     tags: [Prices]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: shareId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Share ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [newPrice]
   *             properties:
   *               newPrice:
   *                 type: number
   *                 format: decimal
   *                 example: 195.89
   *                 description: New price for the share
   *     responses:
   *       200:
   *         description: Share price updated successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Share'
   *       400:
   *         description: Invalid share ID or price
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Share not found
   */
  router.put('/:shareId', authenticateJWT, validate(updateSharePriceSchema), priceController.updateSharePrice);
};
