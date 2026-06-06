import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { config } from './config/index.js';
import { rateLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';
import { logger } from './utils/logger.js';
import chatRoutes from './routes/chat.js';

const app = express();

app.use(helmet({
  contentSecurityPolicy: false,
}));

app.use(cors({
  origin: '*',
  methods: ['POST'],
  allowedHeaders: ['Content-Type'],
}));

app.use('/api', rateLimiter);

app.use(express.json({ limit: '1kb' }));

app.use((req, _res, next) => {
  logger.debug({ method: req.method, url: req.url }, 'Incoming request');
  next();
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api', chatRoutes);

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    html: '<div class="rejection"><p>Endpoint not found.</p></div>',
  });
});

app.use(errorHandler);

export default app;
