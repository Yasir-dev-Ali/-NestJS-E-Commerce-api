import { Injectable, Inject, forwardRef, NotFoundException } from '@nestjs/common';
import type { Notification } from './interfaces/notification.interface';
import { OrdersService } from '../orders/orders.service';

@Injectable()
export class NotificationService {
  private notifications: Notification[] = [];
  private idCounter = 1;

  constructor(
    @Inject(forwardRef(() => OrdersService))
    private readonly ordersService: OrdersService,
  ) {}

  sendPaymentNotification(orderId: string): Notification {
    const notification: Notification = {
      id: String(this.idCounter++),
      orderId,
      message: `Payment notification sent for order ${orderId}`,
      type: 'payment',
      sentAt: new Date(),
    };
    this.notifications.push(notification);
    return notification;
  }

  sendOrderNotification(orderId: string): Notification {
    const order = this.ordersService.findById(orderId);
    const notification: Notification = {
      id: String(this.idCounter++),
      orderId,
      message: `Order confirmation for product ${order.productId}. Total: $${order.totalPrice}`,
      type: 'confirmation',
      sentAt: new Date(),
    };
    this.notifications.push(notification);
    return notification;
  }

  findByOrderId(orderId: string): Notification[] {
    return this.notifications.filter((n) => n.orderId === orderId);
  }
}