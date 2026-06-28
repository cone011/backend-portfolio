import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class DeleteProductDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  productId: string;
}
