import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SqsModule } from './shared/aws/sqs/sqs.module';
import { SecretManagerModule } from './shared/aws/secret-manager/secret-manager.module';
import { ProductModule } from './module/product/product.module';
import { MongodbModule } from './mongodb/mongodb.module';

@Module({
  imports: [SecretManagerModule, SqsModule, ProductModule, MongodbModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
