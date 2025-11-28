export interface ShopifyProduct {
  id: number;
  title: string;
  images: { src: string }[];
  variants: {
    price: string;
    inventory_quantity: number;
  }[];
}
