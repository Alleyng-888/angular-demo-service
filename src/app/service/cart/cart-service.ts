import { Injectable, signal } from '@angular/core';
import { ProductModel } from '../../models/product.model';
import { CartModel } from '../../models/cart.model';
import { ProductService } from '../product/product-service';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  cartItems = signal<CartModel[]>([]);
  
  constructor(private productService: ProductService) {}
  
  addToCart(product: ProductModel) {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.product.id === product.id);
    
    // Kiểm tra stock trước khi thêm
    const productInService = this.productService.listProducts.find(p => p.id === product.id);
    if (!productInService || productInService.inStock <= 0) {
      return;
    }
    
    if (existingItem) {
      // Tăng số lượng nếu đủ stock
      if (productInService.inStock > 0) {
        this.updateQuantity(product.id, existingItem.quantity + 1);
      }
    } else {
      // Thêm sản phẩm mới
      this.cartItems.set([...currentItems, { product, quantity: 1 }]);
      this.decreaseStock(product.id, 1);
    }
  }
  
  removeFromCart(productId: number) {
    const item = this.cartItems().find(item => item.product.id === productId);
    if (item) {
      // Trả lại stock
      this.increaseStock(productId, item.quantity);
    }
    
    this.cartItems.set(
      this.cartItems().filter(item => item.product.id !== productId)
    );
  }
  
  updateQuantity(productId: number, newQuantity: number) {
    if (newQuantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    
    const currentItem = this.cartItems().find(item => item.product.id === productId);
    if (!currentItem) return;
    
    const productInService = this.productService.listProducts.find(p => p.id === productId);
    if (!productInService) return;
    
    const currentQuantity = currentItem.quantity;
    const difference = newQuantity - currentQuantity;
    
    if (difference > 0) {
      // Muốn tăng số lượng - kiểm tra stock
      if (productInService.inStock >= difference) {
        this.cartItems.set(
          this.cartItems().map(item => 
            item.product.id === productId 
              ? { ...item, quantity: newQuantity }
              : item
          )
        );
        this.decreaseStock(productId, difference);
      }
    } else {
      // Giảm số lượng - trả lại stock
      this.cartItems.set(
        this.cartItems().map(item => 
          item.product.id === productId 
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
      this.increaseStock(productId, Math.abs(difference));
    }
  }
  
  private decreaseStock(productId: number, amount: number) {
    const product = this.productService.listProducts.find(p => p.id === productId);
    if (product && product.inStock >= amount) {
      product.inStock -= amount;
    }
  }
  
  private increaseStock(productId: number, amount: number) {
    const product = this.productService.listProducts.find(p => p.id === productId);
    if (product) {
      product.inStock += amount;
    }
  }
  
  getTotalItems() {
    return this.cartItems().length;
  }
  
  getTotalPrice() {
    return this.cartItems().reduce((total, item) => {
      const finalPrice = item.product.price * (1 - item.product.discount / 100);
      return total + (finalPrice * item.quantity);
    }, 0);
  }
}
