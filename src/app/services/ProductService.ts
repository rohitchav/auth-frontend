import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private baseUrl = 'https://auth-backend-92sc.onrender.com/api/products';

  constructor(private http: HttpClient) {}

  getProducts(userId: any) {
    return this.http.get(`${this.baseUrl}/${userId}`);
  }

  addProduct(product: any, userId: any) {
    return this.http.post(`${this.baseUrl}/${userId}`, product);
  }

  updateProduct(id: number, product: any) {
    return this.http.put(`${this.baseUrl}/${id}`, product);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}