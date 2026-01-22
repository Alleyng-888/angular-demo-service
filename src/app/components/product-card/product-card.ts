import { Component, Input } from '@angular/core';
import { ProductModel } from '../../models/product.model';
import { CartService } from '../../service/cart/cart-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
})
export class ProductCard {
  constructor(private cartService: CartService) {}
  @Input() product !: ProductModel;
  
  getFinalPrice() {
    return this.product.price * (1 - this.product.discount / 100);
  }
  
  addToCart() {
    this.cartService.addToCart(this.product);
  }
}
