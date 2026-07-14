import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import winston from 'winston';

import { config } from './config';
import { setupRoutes } from './routes';
import { setupWebSocket } from './api/websocket';
import { DatabaseService } from './services/database';
import { TerminalService } from './services/terminal';
import { FileService } from './services/file';
import { GitService } from './services/git';
import { AIService } from './services/ai';

dotenv.config();

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

class DrawcodeServer {
  private app: Application;
  private httpServer: any;
  private io: SocketIOServer;
  private port: number;

  constructor() {
    this.app = express();
    this.port = config.port;
    this.httpServer = createServer(this.app);
    this.io = new SocketIOServer(this.httpServer, {
      cors: {
        origin: config.corsOrigins,
        methods: ['GET', 'POST'],
      },
    });
  }

  async initialize(): Promise<void> {
    // Initialize services
    await DatabaseService.getInstance().initialize();
    TerminalService.initialize();
    FileService.initialize(config.workspacePath);
    GitService.initialize();
    AIService.initialize();

    // Setup middleware
    this.setupMiddleware();

    // Setup routes
    setupRoutes(this.app);

    // Setup WebSocket
    setupWebSocket(this.io);

    // Error handling
    this.setupErrorHandling();
  }

  private setupMiddleware(): void {
    this.app.use(helmet());
    this.app.use(cors({ origin: config.corsOrigins }));
    this.app.use(compression());
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));
    
    // Request logging
    this.app.use((req, res, next) => {
      logger.info(`${req.method} ${req.path}`);
      next();
    });
  }

  private setupErrorHandling(): void {
    this.app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
      logger.error('Error:', err);
      res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
      });
    });
  }

  async start(): Promise<void> {
    this.httpServer.listen(this.port, () => {
      logger.info(`DRAWCODE server running on port ${this.port}`);
      logger.info(`WebSocket server ready`);
    });
  }

  async shutdown(): Promise<void> {
    logger.info('Shutting down server...');
    
    await DatabaseService.getInstance().shutdown();
    TerminalService.shutdown();
    
    this.httpServer.close(() => {
      logger.info('Server closed');
      process.exit(0);
    });
  }
}

// Start server
const server = new DrawcodeServer();

server.initialize()
  .then(() => server.start())
  .catch((err) => {
    logger.error('Failed to start server:', err);
    process.exit(1);
  });

// Graceful shutdown
process.on('SIGTERM', () => server.shutdown());
process.on('SIGINT', () => server.shutdown());

export default server;
