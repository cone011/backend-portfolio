import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class ConsultProductDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  productId: string;
}
