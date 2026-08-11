import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductsDataResponse } from '../models/products-data';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly httpClient = inject(HttpClient);
  getAllProducts():Observable<ProductsDataResponse>{
   return this.httpClient.get<ProductsDataResponse>('https://fakestoreapi.com/products');
  }
}
