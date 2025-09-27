import { ProductService } from '../../services/productservice';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product.model';


@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss',
})
export class ProductComponent  implements OnInit{
  products:Product[] = [];
  constructor(private productService: ProductService, private cartService:CartService){}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data:Product[])=>{
      this.products=data

    },
      (error) => {
        console.error('Error fetching products:', error);
      })
  }
  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    console.log('Added to cart:', product);
  }
}
