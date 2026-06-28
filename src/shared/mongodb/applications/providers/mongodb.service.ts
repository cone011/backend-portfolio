import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import mongoose, { Connection } from 'mongoose';

@Injectable()
export class MongodbService implements OnModuleInit, OnModuleDestroy {
  private connection: Connection;

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    try {
      await this.connect();
    } catch (error) {
      throw error;
    }
  }

  async onModuleDestroy() {
    try {
      await this.disconnect();
    } catch (error) {
      throw error;
    }
  }

  private async connect() {
    const mongoUri = this.configService.get<string>('MONGODB_URI')!;

    try {
      await mongoose.connect(mongoUri, {
        connectTimeoutMS: 10000,
        socketTimeoutMS: 45000,
        maxPoolSize: 10,
        minPoolSize: 2,
        retryWrites: true,
      });

      this.connection = mongoose.connection;

      this.registerEvents();

      console.log('✅ MongoDB conectado');
    } catch (error) {
      throw error;
    }
  }

  private async disconnect() {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        console.log('🔌 MongoDB desconectado');
      }
    } catch (error) {
      throw error;
    }
  }

  private registerEvents() {
    this.connection.on('error', (err) => {
      console.error('Error en la conexión:', err);
    });

    this.connection.on('disconnected', () => {
      console.warn('⚠️ MongoDB desconectado, intentando reconectar...');
    });

    this.connection.on('reconnected', () => {
      console.log('🔁 MongoDB reconectado');
    });
  }

  getConnection(): Connection {
    return this.connection;
  }

  isConnected(): boolean {
    return mongoose.connection.readyState === 1;
  }

  getStatus() {
    const states: Record<number, string> = {
      0: 'desconectado',
      1: 'conectado',
      2: 'conectando',
      3: 'desconectando',
    };

    return {
      estado: states[mongoose.connection.readyState],
      host: mongoose.connection.host,
      puerto: mongoose.connection.port,
      baseDeDatos: mongoose.connection.name,
    };
  }
}
