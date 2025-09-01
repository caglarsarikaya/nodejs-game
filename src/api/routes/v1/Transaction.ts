import { Router } from 'express';
import { TransactionController } from '../../../controller/TransactionController'; // Ensure the casing matches the actual file name
import container from '../../../config/inversify';
import { validate } from '../../../middleware/Validation';
import { transactionSchema } from '../../../utils/validation/schema';
import { authenticateJWT } from '../../../middleware/AuthenticateJWT';

/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Transaction management endpoints
 */


const router = Router();
const transactionController = container.get<TransactionController>(TransactionController);

export default (app: Router): void => {
  app.use('/v1/transaction', authenticateJWT, router);

  /**
   * @swagger
   * /api/v1/transaction/deposit/{userId}:
   *   post:
   *     summary: Deposit funds
   *     description: Deposit money into user account
   *     tags: [Transactions]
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
   *             required: [amount]
   *             properties:
   *               amount:
   *                 type: number
   *                 format: decimal
   *                 example: 10000.00
   *               description:
   *                 type: string
   *                 example: Initial deposit
   *     responses:
   *       201:
   *         description: Deposit successful
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Transaction'
   *       400:
   *         description: Validation error
   *       401:
   *         description: Unauthorized
   */
  router.post('/deposit/:userId', validate(transactionSchema), transactionController.deposit);

  /**
   * @swagger
   * /api/v1/transaction/withdraw/{userId}:
   *   post:
   *     summary: Withdraw funds
   *     description: Withdraw money from user account
   *     tags: [Transactions]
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
   *             required: [amount]
   *             properties:
   *               amount:
   *                 type: number
   *                 format: decimal
   *                 example: 5000.00
   *               description:
   *                 type: string
   *                 example: Withdrawal
   *     responses:
   *       201:
   *         description: Withdrawal successful
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Transaction'
   *       400:
   *         description: Validation error or insufficient funds
   *       401:
   *         description: Unauthorized
   */
  router.post('/withdraw/:userId', validate(transactionSchema), transactionController.withdraw);
};