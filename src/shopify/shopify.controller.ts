import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ShopifyService } from './shopify.service';

@Controller()
export class ShopifyController {
  constructor(private readonly shopifyService: ShopifyService) {}

  // ⭐ This route is required when Shopify loads the app inside the Admin
  @Get('/')
  root(@Res() res: Response) {
    res.send(`
      <html>
        <head>
          <title>Catalog Sync App</title>
        </head>
        <body style="font-family: Arial; padding: 40px;">
          <h1>✔️ Catalog Sync App Installed</h1>
          <p>Your Nest.js backend is successfully connected to Shopify.</p>
          <p>You can now connect this backend to your catalog frontend.</p>
        </body>
      </html>
    `);
  }

  // ⭐ Your existing working route (unchanged)
  @Get('shopify/products')
  async getProducts() {
    return this.shopifyService.getProducts();
  }
}
