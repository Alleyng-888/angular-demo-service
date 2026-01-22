import { Component } from '@angular/core';
import { CartService } from '../../service/cart/cart-service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  constructor(public cartService: CartService) {}
  
  getFinalPrice(price: number, discount: number) {
    return (price * (1 - discount / 100)).toFixed(2);
  }
  
  getItemTotal(price: number, discount: number, quantity: number) {
    return (price * (1 - discount / 100) * quantity).toFixed(2);
  }
  
  increaseQuantity(productId: number, currentQuantity: number) {
    this.cartService.updateQuantity(productId, currentQuantity + 1);
  }
  
  decreaseQuantity(productId: number, currentQuantity: number) {
    this.cartService.updateQuantity(productId, currentQuantity - 1);
  }
  
  removeItem(productId: number) {
    this.cartService.removeFromCart(productId);
  }
}
