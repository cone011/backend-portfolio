/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable no-useless-catch */
/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  SQSClient,
  Message,
  ReceiveMessageCommand,
  DeleteMessageCommand,
  SendMessageCommand,
} from '@aws-sdk/client-sqs';
import { Injectable } from '@nestjs/common';
import { getAwsConfiguration } from 'src/shared/aws/config/aws.config';

@Injectable()
export class SqsService {
  private readonly clientSQS: SQSClient;

  constructor() {
    const awsConfig = getAwsConfiguration();

    this.clientSQS = new SQSClient(awsConfig);
  }

  async receiveMessage(): Promise<Message[]> {
    try {
      const command = new ReceiveMessageCommand({
        QueueUrl: '',
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 600,
      });

      const response = await this.clientSQS.send(command);

      const dataResponse = response.Messages ?? [];
      return dataResponse;
    } catch (error) {
      throw error;
    }
  }

  async deleteMessage(receiptHandle: string): Promise<void> {
    try {
      const command = new DeleteMessageCommand({
        QueueUrl: '',
        ReceiptHandle: receiptHandle,
      });

      await this.clientSQS.send(command);
    } catch (error) {
      throw error;
    }
  }

  async sendMessage(payload: any): Promise<void> {
    try {
      const command = new SendMessageCommand({
        QueueUrl: '',
        MessageBody: JSON.stringify({
          action: 'send-notification-event',
          timestamp: new Date().toISOString(),
          payload: payload,
        }),
      });

      const response = await this.clientSQS.send(command);

      console.log('Mensaje enviado:', response.MessageId);
    } catch (error) {
      throw error;
    }
  }
}
