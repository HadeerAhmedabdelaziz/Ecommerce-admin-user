import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

import { HttpClient } from '@angular/common/http';
import {  Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Category } from '../models/category.model';




@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://fakestoreapi.com';
  constructor(private http:HttpClient){}

  // جلب كل المنتجات
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`).pipe(
      map(products => products.map(p => {
        let categoryId = 0;
        if(p.category === "electronics") categoryId = 1;
        else if(p.category === "jewelery") categoryId = 2;
        else if(p.category === "men's clothing") categoryId = 3;
        else if(p.category === "women's clothing") categoryId = 4;
        return { ...p, categoryId };
      }))
    );
  }


  // جلب كل الفئات
getCategories(): Observable<Category[]> {
  return this.http.get<string[]>(`${this.apiUrl}/products/categories`).pipe(
    map(names => names.map((name, index) => ({ id: index + 1, name }))) // نضيف id يدويًا
  );
}

  // جلب المنتجات حسب الفئة (لو الـ API يدعم)
  getProductsByCategory(categoryId: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products/category/${categoryId}`);
  }
}
