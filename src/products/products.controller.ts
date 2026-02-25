import { Controller, Get, Param } from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Product } from './interfaces/product.interface';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get(':id')
  getProductById(@Param('id') id: string): Product {
    return this.productsService.findById(id);
  }
}