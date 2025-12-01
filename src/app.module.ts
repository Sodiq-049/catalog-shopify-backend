import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ShopifyModule } from './shopify/shopify.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ShopifyModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
