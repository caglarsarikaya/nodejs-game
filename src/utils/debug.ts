// Debug utility for consistent logging
export class DebugLogger {
  private static isDebugMode = process.env.NODE_ENV === 'development' || process.env.DEBUG === 'true';

  static log(message: string, data?: any, level: 'info' | 'warn' | 'error' | 'debug' = 'info') {
    if (!this.isDebugMode && level === 'debug') return;

    const timestamp = new Date().toISOString();
    const prefix = this.getLevelPrefix(level);
    
    console.log(`${prefix} [${timestamp}] ${message}`);
    
    if (data) {
      console.log(JSON.stringify(data, null, 2));
    }
  }

  static info(message: string, data?: any) {
    this.log(message, data, 'info');
  }

  static warn(message: string, data?: any) {
    this.log(message, data, 'warn');
  }

  static error(message: string, data?: any) {
    this.log(message, data, 'error');
  }

  static debug(message: string, data?: any) {
    this.log(message, data, 'debug');
  }

  private static getLevelPrefix(level: string): string {
    switch (level) {
      case 'info': return 'ℹ️';
      case 'warn': return '⚠️';
      case 'error': return '❌';
      case 'debug': return '🐛';
      default: return 'ℹ️';
    }
  }

  // Database query logging
  static query(sql: string, params?: any) {
    this.debug('Database Query:', { sql, params });
  }

  // API request logging
  static request(method: string, url: string, body?: any) {
    this.info(`${method} ${url}`, body);
  }

  // API response logging
  static response(statusCode: number, data?: any) {
    this.info(`Response ${statusCode}`, data);
  }
}

// Convenience functions
export const debug = DebugLogger.debug.bind(DebugLogger);
export const info = DebugLogger.info.bind(DebugLogger);
export const warn = DebugLogger.warn.bind(DebugLogger);
export const error = DebugLogger.error.bind(DebugLogger);
export const query = DebugLogger.query.bind(DebugLogger);
export const request = DebugLogger.request.bind(DebugLogger);
export const response = DebugLogger.response.bind(DebugLogger);
