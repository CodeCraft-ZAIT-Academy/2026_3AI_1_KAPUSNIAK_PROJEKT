import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { Product, ProductResponse } from '../models/product.model';
import { productTranslations } from '../data/product-translations';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);
  private apiUrl = 'https://dummyjson.com/products';

  getProducts(): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      `${this.apiUrl}?limit=0`
    ).pipe(
      map((response: ProductResponse) => ({
        ...response,
        products: this.translateProducts(response.products)
      }))
    );
  }

  getProductsByCategory(category: string): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(
      `${this.apiUrl}/category/${encodeURIComponent(category)}`
    ).pipe(
      map((response: ProductResponse) => ({
        ...response,
        products: this.translateProducts(response.products)
      }))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(
      `${this.apiUrl}/${id}`
    ).pipe(
      map((product: Product) => this.translateProduct(product))
    );
  }

  getTranslatedProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse>(
      `${this.apiUrl}?limit=0`
    ).pipe(
      map((response: ProductResponse) =>
        response.products
          .filter((product: Product) => productTranslations[product.id] !== undefined)
          .map((product: Product) => this.translateProduct(product))
      )
    );
  }

  private translateProducts(products: Product[]): Product[] {
    return products.map((product: Product) => this.translateProduct(product));
  }

  private translateProduct(product: Product): Product {
    const translation = productTranslations[product.id];

    if (!translation) {
      return product;
    }

    return {
      ...product,
      title: translation.title,
      description: translation.description
    };
  }
}