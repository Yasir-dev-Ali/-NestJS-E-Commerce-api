import { Module, forwardRef } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { OrdersModule } from '../orders/orders.module'; // Adjust path as needed

@Module({
  imports: [
    // ✅ Use forwardRef to break circular dependency
    forwardRef(() => OrdersModule),
  ],
  controllers: [NotificationController],
  providers: [NotificationService],
  exports: [NotificationService], // ✅ Export for OrdersModule
})
export class NotificationModule {}