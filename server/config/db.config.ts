import mongoose from 'mongoose';
import { logger } from '../utils/logger';
import { envConfig } from './env.config';

class DatabaseService {
  private static instance: DatabaseService;
  private isConnected = false;
  private connectionAttempts = 0;
  private maxRetries = 5;

  private constructor() {
    mongoose.set('bufferCommands', false);
    this.setupMongooseListeners();
  }

  public static getInstance(): DatabaseService {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new DatabaseService();
    }
    return DatabaseService.instance;
  }

  private setupMongooseListeners(): void {
    mongoose.connection.on('connected', () => {
      this.isConnected = true;
      this.connectionAttempts = 0;
      logger.info('MongoDB Atlas connected successfully.');
    });

    mongoose.connection.on('error', (err: any) => {
      this.isConnected = false;
      logger.warn(`MongoDB Atlas connection event issue: ${err?.message || 'Connection error'}`);
    });

    mongoose.connection.on('disconnected', () => {
      this.isConnected = false;
      logger.warn('MongoDB Atlas disconnected. Attempting automatic reconnect...');
    });
  }

  public async connect(): Promise<boolean> {
    if (this.isConnected) {
      return true;
    }

    const uri = envConfig.MONGODB_URI;

    if (!uri || uri.includes('user:password@cluster')) {
      logger.warn('[Database] MONGODB_URI is not configured or using default template. Database features operating in fallback mode.');
      return false;
    }

    try {
      this.connectionAttempts++;
      logger.info(`[Database] Connecting to MongoDB Atlas...`);

      await mongoose.connect(uri, {
        maxPoolSize: 5,
        minPoolSize: 1,
        serverSelectionTimeoutMS: 2500,
        socketTimeoutMS: 10000,
        family: 4,
      });

      this.isConnected = true;
      return true;
    } catch (error: any) {
      this.isConnected = false;
      logger.warn(`[Database] MongoDB Atlas connection unavailable (${error?.message || 'Server selection timeout'}). Operating seamlessly with in-memory dataset fallback.`);
      return false;
    }
  }

  public async disconnect(): Promise<void> {
    if (this.isConnected) {
      await mongoose.disconnect();
      this.isConnected = false;
      logger.info('[Database] MongoDB Atlas disconnected gracefully.');
    }
  }

  public getStatus(): { isConnected: boolean; readyState: number; readyStateName: string } {
    const readyState = mongoose.connection.readyState;
    const states: Record<number, string> = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };

    return {
      isConnected: readyState === 1,
      readyState,
      readyStateName: states[readyState] || 'unknown',
    };
  }
}

export const dbService = DatabaseService.getInstance();
export const isDbConnected = (): boolean => mongoose.connection.readyState === 1;
