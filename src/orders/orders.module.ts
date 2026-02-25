import { Module, forwardRef } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { ProductsModule } from '../products/products.module'; // Adjust path
import { NotificationModule } from '../notification/notification.module'; // Adjust path

@Module({
  imports: [
    ProductsModule,
    // ✅ Use forwardRef to break circular dependency
    forwardRef(() => NotificationModule),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService], // ✅ Export for NotificationModule
})
export class OrdersModule {}