/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsNumber, IsString, IsNotEmpty, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  @Min(0)
  price: number;
}
