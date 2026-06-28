import { Module } from '@nestjs/common';
import { SecretManagerService } from './applications/services/secret-manager.service';

@Module({
  providers: [SecretManagerService],
  exports: [SecretManagerService],
})
export class SecretManagerModule {}
