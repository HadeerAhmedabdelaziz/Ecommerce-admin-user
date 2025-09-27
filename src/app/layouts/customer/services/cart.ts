import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
   private cartItems: Product[] = [];
   private cartSubject = new BehaviorSubject<Product[]>([]);

  cart$ = this.cartSubject.asObservable();

  constructor() {}

  addToCart(product: Product): void {
    this.cartItems.push(product);
    this.cartSubject.next(this.cartItems);
  }

  getCartItems(): Product[] {
    return this.cartItems;
  }

  clearCart(): void {
    this.cartItems = [];
     this.cartSubject.next(this.cartItems); //  نحدث الـ UI

  }
   removeFromCart(product: Product): void {
    this.cartItems = this.cartItems.filter(p => p.id !== product.id);
        this.cartSubject.next(this.cartItems); //  نحدث الـ UI

  }
  updateCart(cart: Product[]): void {
  this.cartItems = cart;
      this.cartSubject.next(this.cartItems); //  نحدث الـ UI

}

}
