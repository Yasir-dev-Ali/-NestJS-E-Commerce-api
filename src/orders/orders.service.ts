import { Injectable, Inject, forwardRef, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { NotificationService } from '../notification/notification.service';
import type { Order } from './interfaces/order.interface';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private idCounter = 1;

  constructor(
    private readonly productsService: ProductsService,
    @Inject(forwardRef(() => NotificationService))
    private readonly notificationService: NotificationService,
  ) {}

  createOrder(productId: string, quantity: number = 1): Order {
    const product = this.productsService.findById(productId);
    this.productsService.reduceStock(productId, quantity);

    const order: Order = {
      id: String(this.idCounter++),
      productId,
      quantity,
      totalPrice: product.price * quantity,
      status: 'pending',
    };
    this.orders.push(order);
    return order;
  }

  placedOrder(id: string): { order: Order; notification: any } {
    const order = this.findById(id);
    order.status = 'completed';
    const notification = this.notificationService.sendPaymentNotification(id);
    return { order, notification };
  }

  findById(id: string): Order {
    const order = this.orders.find((o) => o.id === id);
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }
    return order;
  }
}