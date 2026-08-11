import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { ProductsData } from '../../models/products-data';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit, OnDestroy {
private readonly productsService =  inject(ProductsService);
ProductsList:ProductsData[]=[];
refSub$!:Subscription
ngOnInit(): void {
  this.productsService.getAllProducts().subscribe({
    next:(res)=>{
this.ProductsList = res
    },
    error:(err)=>{
            console.log(err);

    },
    complete:()=>{
            console.log('completed')

    },

  });
  this.getAllProductsData();
}
getAllProductsData():void{
  this.refSub$ = this.productsService.getAllProducts().subscribe({});

};
ngOnDestroy(): void {
  this.refSub$.unsubscribe
}
}
