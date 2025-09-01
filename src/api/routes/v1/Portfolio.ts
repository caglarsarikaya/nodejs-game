import { Router } from 'express';
import container from '../../../config/inversify';
import { PortfolioController } from '../../../controller/PortfolioController';
import { authenticateJWT, authenticateJWTNoUser } from '../../../middleware/AuthenticateJWT';

/**
 * @swagger
 * tags:
 *   name: Portfolio
 *   description: Portfolio management endpoints
 */

const router = Router();
const portfolioController = container.get<PortfolioController>(PortfolioController);

export default (app: Router): void => {
  app.use('/v1/portfolio', router);

  /**
   * @swagger
   * /api/v1/portfolio/create/{userId}:
   *   post:
   *     summary: Create portfolio
   *     description: Create a new portfolio for a user
   *     tags: [Portfolio]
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
   *       201:
   *         description: Portfolio created successfully
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Portfolio'
   *       400:
   *         description: Invalid user ID
   *       401:
   *         description: Unauthorized
   */
  router.post('/create/:userId', authenticateJWT, portfolioController.createPortfolio);

  /**
   * @swagger
   * /api/v1/portfolio/holdings/{userId}:
   *   get:
   *     summary: Get portfolio holdings
   *     description: Retrieve all portfolio holdings for a user
   *     tags: [Portfolio]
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
   *         description: Portfolio holdings retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PortfolioHolding'
   *       400:
   *         description: Invalid user ID
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Portfolio not found
   */
  router.get('/holdings/:userId', authenticateJWT, portfolioController.getPortfolioHoldings);

  /**
   * @swagger
   * /api/v1/portfolio/holdings/share:
   *   get:
   *     summary: Get holdings by share
   *     description: Retrieve portfolio holdings for a specific share
   *     tags: [Portfolio]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: query
   *         name: userId
   *         required: true
   *         schema:
   *           type: integer
   *         description: User ID
   *       - in: query
   *         name: shareId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Share ID
   *     responses:
   *       200:
   *         description: Holdings retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PortfolioHolding'
   *       400:
   *         description: Invalid user ID or share ID
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Share not found
   */
  router.get('/holdings/share', authenticateJWT, portfolioController.getPortfolioHoldingsByShare);
};
