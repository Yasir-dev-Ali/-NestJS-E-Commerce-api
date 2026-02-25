import { Injectable, NotFoundException } from '@nestjs/common';
import type { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: '1', name: 'Laptop', price: 999.99, stock: 10 },
    { id: '2', name: 'Phone', price: 599.99, stock: 20 },
  ];

  findById(id: string): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }
    return product;
  }

  reduceStock(id: string, quantity: number): void {
    const product = this.findById(id);
    if (product.stock < quantity) {
      throw new Error('Insufficient stock');
    }
    product.stock -= quantity;
  }
}