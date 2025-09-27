import { Component } from '@angular/core';
import { ProductService } from '../../services/productservice';
import { Category } from '../../models/category.model';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-category',
  standalone: false,
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent {

  categories: Category[] = [];
  products: Product[] = [];
  selectedCategoryId: number | null = null;

  constructor(private productService: ProductService, private cartService:CartService) {}

  ngOnInit(): void {
    this.productService.getCategories().subscribe(
      data => this.categories = data,
      error => console.error('Error fetching categories', error)
    );
  }

  getCategories(): void {
    this.productService.getCategories().subscribe(
      (data: Category[]) => this.categories = data,
     (error) => console.error('Error fetching categories', error)
    );
  }

selectCategory(categoryId: number): void {
    this.selectedCategoryId = categoryId;
    this.productService.getProducts().subscribe(
      data => this.products = data.filter(p => p.categoryId === categoryId),
      error => console.error('Error fetching products', error)
    );
  }
   addToCart(product: Product): void {
    this.cartService.addToCart(product);
    console.log('Added to cart:', product);
  }

}

