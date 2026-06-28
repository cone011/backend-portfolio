import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class ConsultProductoDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  productId: string;
}
