import { Module } from '@nestjs/common';
import { SqsService } from './applications/services/sqs.service';

@Module({
  providers: [SqsService],
  exports: [SqsService],
})
export class SqsModule {}
