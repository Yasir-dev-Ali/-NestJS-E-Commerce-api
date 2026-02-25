import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';
import type { Order } from './interfaces/order.interface';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  createOrder(@Body('product_id') productId: string): Order {
    return this.ordersService.createOrder(productId);
  }

  @Get(':id')
  findById(@Param('id') id: string): Order {
    return this.ordersService.findById(id);
  }

  @Get(':id/place')
  placedOrder(@Param('id') id: string): { order: Order; notification: any } {
    return this.ordersService.placedOrder(id);
  }
}