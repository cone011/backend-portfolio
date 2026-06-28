import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class DeleteProduct {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  productId: string;
}
