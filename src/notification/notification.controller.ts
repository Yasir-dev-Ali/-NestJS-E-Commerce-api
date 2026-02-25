import { Controller, Get, Param } from '@nestjs/common';
import { NotificationService } from './notification.service';
import type { Notification } from './interfaces/notification.interface';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get('order/:orderId')
  sendOrderNotification(@Param('orderId') orderId: string): Notification {
    return this.notificationService.sendOrderNotification(orderId);
  }

  @Get('order/:orderId/history')
  findByOrderId(@Param('orderId') orderId: string): Notification[] {
    return this.notificationService.findByOrderId(orderId);
  }
}