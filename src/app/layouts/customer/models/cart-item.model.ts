import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
  totalPrice?: number; // يمكن تحسبه كـ quantity * product.price
}
