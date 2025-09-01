import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Stock Trading API',
      version: '1.0.0',
      description: 'A comprehensive API for stock trading, portfolio management, and financial transactions',
      contact: {
        name: 'API Support',
        email: 'support@stocktrading.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:8081',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            username: { type: 'string', example: 'john_trader' },
            email: { type: 'string', example: 'john.trader@email.com' },
            balance: { type: 'number', format: 'decimal', example: 50000.00 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Share: {
          type: 'object',
          properties: {
            share_id: { type: 'integer', example: 1 },
            symbol: { type: 'string', example: 'AAPL' },
            name: { type: 'string', example: 'Apple Inc.' },
            latest_price: { type: 'number', format: 'decimal', example: 195.89 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Portfolio: {
          type: 'object',
          properties: {
            portfolio_id: { type: 'integer', example: 1 },
            user_id: { type: 'integer', example: 1 },
            balance: { type: 'number', format: 'decimal', example: 25000.00 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Trade: {
          type: 'object',
          properties: {
            trade_id: { type: 'integer', example: 1 },
            portfolio_id: { type: 'integer', example: 1 },
            share_id: { type: 'integer', example: 1 },
            trade_type: { type: 'string', enum: ['BUY', 'SELL'], example: 'BUY' },
            quantity: { type: 'integer', example: 100 },
            price: { type: 'number', format: 'decimal', example: 195.89 },
            price_type: { type: 'string', enum: ['LIMIT', 'MARKET'], example: 'MARKET' },
            trade_date: { type: 'string', format: 'date-time' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Order: {
          type: 'object',
          properties: {
            order_id: { type: 'integer', example: 1 },
            portfolio_id: { type: 'integer', example: 1 },
            share_id: { type: 'integer', example: 1 },
            order_type: { type: 'string', enum: ['BUY', 'SELL'], example: 'BUY' },
            quantity: { type: 'integer', example: 100 },
            remaining_quantity: { type: 'integer', example: 100 },
            price: { type: 'number', format: 'decimal', example: 195.89 },
            order_date: { type: 'string', format: 'date-time' },
            status: { type: 'string', enum: ['PENDING', 'COMPLETED', 'PARTIALLY_COMPLETED', 'CANCELLED'], example: 'PENDING' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Transaction: {
          type: 'object',
          properties: {
            transaction_id: { type: 'integer', example: 1 },
            user_id: { type: 'integer', example: 1 },
            transaction_type: { type: 'string', enum: ['DEPOSIT', 'WITHDRAWAL'], example: 'DEPOSIT' },
            amount: { type: 'number', format: 'decimal', example: 50000.00 },
            description: { type: 'string', example: 'Initial deposit for trading' },
            transaction_date: { type: 'string', format: 'date-time' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        PortfolioHolding: {
          type: 'object',
          properties: {
            portfolio_id: { type: 'integer', example: 1 },
            share_id: { type: 'integer', example: 1 },
            quantity: { type: 'integer', example: 100 },
            average_price: { type: 'number', format: 'decimal', example: 195.89 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        SharePrice: {
          type: 'object',
          properties: {
            price_id: { type: 'integer', example: 1 },
            share_id: { type: 'integer', example: 1 },
            price: { type: 'number', format: 'decimal', example: 195.89 },
            recorded_at: { type: 'string', format: 'date-time' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'john.trader@email.com' },
            password: { type: 'string', example: 'SecurePass123!' }
          }
        },
        LoginResponse: {
          type: 'object',
          properties: {
            token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
            user: { $ref: '#/components/schemas/User' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Error message' },
            status: { type: 'integer', example: 400 },
            timestamp: { type: 'string', format: 'date-time' }
          }
        }
      }
    }
  },
  // Scan all route files for JSDoc comments
  apis: ['./src/api/routes/v1/*.ts']
};

export const specs = swaggerJSDoc(options);
