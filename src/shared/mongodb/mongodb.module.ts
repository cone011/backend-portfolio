import { Module } from '@nestjs/common';
import { MongodbService } from './applications/providers/mongodb.service';

@Module({
  exports: [MongodbService],
  providers: [MongodbService],
})
export class MongodbModule {}
