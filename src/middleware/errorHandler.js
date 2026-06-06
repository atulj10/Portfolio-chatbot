import { logger } from '../utils/logger.js';

export function errorHandler(err, req, res, _next) {
  logger.error({ err, method: req.method, url: req.url }, 'Unhandled error');

  const status = err.statusCode || err.status || 500;
  const html =
    err.html ||
    '<div class="error"><p>Something went wrong. Please try again later.</p></div>';

  res.status(status).json({
    success: false,
    html,
  });
}
