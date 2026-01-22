import { Component } from '@angular/core';
import { ProductCard } from "../../components/product-card/product-card";
import { ProductService } from '../../service/product/product-service';
import { ProductModel } from '../../models/product.model';
@Component({
  selector: 'app-home',
  imports: [ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  listProducts: ProductModel[] = [];
  constructor(private productService: ProductService) {
    this.listProducts = this.productService.listProducts;
  }
}
