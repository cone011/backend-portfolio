import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import {
  ConsultProductDto,
  CreateProductDto,
  DeleteProductDto,
} from '../../applications/dtos';
import { ProductService } from '../../applications/services/product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get(':productId')
  async consultProduct(@Param() consultProductDto: ConsultProductDto) {
    return this.productService.consultProduct(consultProductDto);
  }

  @Post()
  async create(@Body() createProductDto: CreateProductDto) {
    return this.productService.createProduct(createProductDto);
  }

  @Delete(':productId')
  remove(@Param() deleteProductDto: DeleteProductDto) {
    return this.productService.deleteProduct(deleteProductDto);
  }
}
