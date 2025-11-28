import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ShopifyService {

  private shopUrl = `https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/api/2024-10`;

  private authHeader = {
    "X-Shopify-Access-Token": process.env.SHOPIFY_ADMIN_TOKEN,
    "Content-Type": "application/json"
  };

  async getProducts() {
    const url = `${this.shopUrl}/products.json`;

    const response = await axios.get(url, {
      headers: this.authHeader,
    });

    return response.data.products.map((p) => ({
      id: p.id,
      title: p.title,
      price: p.variants[0]?.price,
      image: p.images[0]?.src,
      inStock: p.variants[0]?.inventory_quantity > 0,
    }));
  }
}
