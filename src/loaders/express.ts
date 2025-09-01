import express from 'express';
import config from '../config/config';
import routes from '../api';
import { errorHandler } from '../middleware/ErrorHandler';
import morgan from 'morgan';
import compression from 'compression';
import helmet from 'helmet';
import { apiLimiter } from '../middleware/RateLimiter';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { specs } from '../config/swagger';
import { debugMiddleware } from '../middleware/DebugMiddleware';

export default ({ app }: { app: express.Application }) => {
  /**
   * Health Check endpoints
   * @TODO Explain why they are here

  app.get("/status", (req, res) => {
    res.status(200).end();
  });
  app.head("/status", (req, res) => {
    res.status(200).end();
  });

  */
  // Enable Cross Origin Resource Sharing to all origins by default
  app.use(cors());
  
  // Debug middleware (only in development)
  if (config.env === 'development') {
    app.use(debugMiddleware);
  }
  
  // Root route - redirect to Swagger documentation
  app.get('/', (req, res) => {
    res.redirect('/swagger');
  });

  // Transforms the raw string of req.body into json
  app.use(express.json());
  if (config.env === 'development') {
    app.use(morgan('dev'));
  }
  app.use(compression());
  app.use(helmet());
  // Apply rate limiting to all routes
  app.use(apiLimiter);
  
  // Swagger documentation
  app.use('/swagger', swaggerUi.serve, swaggerUi.setup(specs, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Stock Trading API Documentation'
  }));
  
  // Load API routes
  app.use(config.api.prefix, routes());

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Global error handler
  app.use(errorHandler);
};
