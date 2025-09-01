import { Request, Response, NextFunction } from 'express';
import { debug, info, request, response } from '../utils/debug';

export const debugMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Log incoming request
  request(req.method, req.url, {
    body: req.body,
    query: req.query,
    params: req.params,
    headers: {
      'user-agent': req.get('User-Agent'),
      'content-type': req.get('Content-Type'),
      authorization: req.get('Authorization') ? '[REDACTED]' : undefined
    }
  });

  // Capture response data
  const originalSend = res.send;
  res.send = function(data) {
    response(res.statusCode, data);
    return originalSend.call(this, data);
  };

  // Log response headers
  res.on('finish', () => {
    info(`Request completed: ${req.method} ${req.url} - ${res.statusCode}`);
  });

  next();
};

// Database query logging middleware
export const debugDatabase = (req: Request, res: Response, next: NextFunction) => {
  // This would be used with Sequelize hooks
  debug('Database middleware loaded');
  next();
};
