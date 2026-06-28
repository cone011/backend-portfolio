/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable no-useless-catch */
import {
  CreateSecretCommand,
  GetSecretValueCommand,
  ListSecretsCommand,
  SecretsManagerClient,
  UpdateSecretCommand,
} from '@aws-sdk/client-secrets-manager';
import { Injectable } from '@nestjs/common';
import { getAwsConfiguration } from '../../../config/aws.config';

@Injectable()
export class SecretManagerService {
  private readonly secretManagerClient: SecretsManagerClient;

  constructor() {
    const awsConfig = getAwsConfiguration();

    this.secretManagerClient = new SecretsManagerClient(awsConfig);
  }

  /**
   * Obtiene un secreto y lo parsea como objeto JSON.
   */
  async getSecret<T = Record<string, string>>(name: string): Promise<T> {
    try {
      const response = await this.secretManagerClient.send(
        new GetSecretValueCommand({ SecretId: name }),
      );

      const dataObtain = JSON.parse(response.SecretString!) as T;

      return dataObtain;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Obtiene un secreto como string sin parsear.
   */
  async getRawSecret(name: string): Promise<string> {
    try {
      const response = await this.secretManagerClient.send(
        new GetSecretValueCommand({ SecretId: name }),
      );

      return response.SecretString!;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Crea el secreto si no existe, o lo actualiza si ya existe (upsert).
   */
  async saveSecret(name: string, value: string): Promise<void> {
    try {
      await this.secretManagerClient.send(
        new UpdateSecretCommand({ SecretId: name, SecretString: value }),
      );

      console.log(`Secreto actualizado: ${name}`);
    } catch (error: any) {
      if (error.name === 'ResourceNotFoundException') {
        await this.secretManagerClient.send(
          new CreateSecretCommand({ Name: name, SecretString: value }),
        );
        console.log(`Secreto creado: ${name}`);
      } else {
        throw error;
      }
    }
  }

  /**
   * Lista los nombres de todos los secretos
   */
  async listSecretNames(): Promise<string[]> {
    try {
      const response = await this.secretManagerClient.send(
        new ListSecretsCommand({}),
      );

      const secrets = response.SecretList ?? [];

      const formattedSecrets = secrets
        .map((secret) => secret.Name!)
        .filter(Boolean);

      return formattedSecrets;
    } catch (error) {
      throw error;
    }
  }
}
