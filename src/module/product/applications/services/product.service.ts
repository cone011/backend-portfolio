import { Injectable } from '@nestjs/common';
import { MongodbService } from 'src/shared/mongodb/applications/providers/mongodb.service';
import {
  ConsultProductDto,
  CreateProductDto,
  DeleteProductDto,
  UpdateProductoDto,
} from '../dtos';
import {
  productModelName,
  ProductSchema,
} from '../../domain/schemas/product.schema';

@Injectable()
export class ProductService {
  constructor(private mongoServie: MongodbService) {}

  async createProduct(createProductDto: CreateProductDto): Promise<void> {
    try {
      console.log(createProductDto);
    } catch (error) {
      throw error;
    }
  }

  async consultProduct(consultProductDto: ConsultProductDto): Promise<any> {
    try {
      console.log(consultProductDto);

      return consultProductDto;
    } catch (error) {
      throw error;
    }
  }

  async upadteProduct(updateProductoDto: UpdateProductoDto): Promise<any> {
    try {
      console.log(updateProductoDto);

      return updateProductoDto;
    } catch (error) {
      throw error;
    }
  }

  async deleteProduct(deleteProductDto: DeleteProductDto): Promise<void> {
    try {
      console.log(deleteProductDto);
    } catch (error) {
      throw error;
    }
  }
}
