import { Module } from '@nestjs/common';
import { ProductController } from './infrastructure/controllers/product.controller';
import { ProductService } from './applications/services/product.service';
import { MongodbModule } from 'src/shared/mongodb/mongodb.module';

@Module({
  controllers: [ProductController],
  providers: [ProductService],
  imports: [MongodbModule],
})
export class ProductModule {}
