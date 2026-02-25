import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';

import { UsersService } from './users/users.service'
import { ProductsController } from './products/products.controller';
import { ProductsService } from './products/products.service';
import { ProductsModule } from './products/products.module';
import { OrdersController } from './orders/orders.controller';
import { OrdersModule } from './orders/orders.module';
import { NotificationModule } from './notification/notification.module';



@Module({
  imports: [UsersModule, ProductsModule, OrdersModule,NotificationModule ],
  controllers: [AppController, UsersController, ProductsController, OrdersController],
  providers: [AppService, UsersService, ProductsService],
})
export class AppModule {}
