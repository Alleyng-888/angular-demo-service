import { Injectable } from '@angular/core';
import { ProductModel } from '../../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  listProducts: ProductModel[] = [
    {
      id: 1,
      name: 'Ultrabook Pro 14',
      price: 1890,
      description: '14-inch OLED, Intel Core Ultra, 16GB/1TB, chỉ 1.2kg cho di động tối ưu.',
      inStock: 20,
      discount: 10,
      imageUrl: 'https://bizweb.dktcdn.net/thumb/1024x1024/100/318/659/products/mbp14-spacegray-select-202110-jpeg-9e7cace4-24d4-4566-b274-aedd4f96f7b0-3f137ec4-54ce-4a61-a238-0d94841b0ab2.jpg?v=1653638917717',
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Nova X Flagship Phone',
      price: 999,
      description: '6.7" AMOLED 120Hz, camera ba cảm biến, 5G, pin 5000mAh sạc nhanh.',
      inStock: 35,
      discount: 8,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqDcKS7pk9lrPCN-Co2gYnEH1pfcUmArweCQ&s',
      rating: 4.6,
    },
    {
      id: 3,
      name: 'Pulse ANC Headphones',
      price: 280,
      description: 'Hybrid ANC, 40 giờ pin, multipoint Bluetooth, âm trầm sâu và trong.',
      inStock: 25,
      discount: 15,
      imageUrl: 'https://boost-lifestyle.co/cdn/shop/files/pulse-1-1.webp?v=1761638845&width=1080',
      rating: 4.7,
    },
 
    {
      id: 4,
      name: 'Mechanical Keyboard Pro',
      price: 120,
      description: 'RGB hot-swappable mechanical keyboard for productivity and gaming.',
      inStock: 30,
      discount: 8,
      imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXpWGQhg58o6VLkBnltj-ZV8sNkP6J4SFzew&s',
      rating: 4.6,
    },
    {
      id: 5,
      name: '4K Monitor UltraSharp',
      price: 450,
      description: '27-inch 4K IPS display with ultra-thin bezels and vivid colors.',
      inStock: 20,
      discount: 12,
      imageUrl: 'https://bizweb.dktcdn.net/thumb/1024x1024/100/329/122/products/man-hinh-4k-dell-ultrasharp-27-inch-ips-60hz-u2723qe-2.jpg?v=1712419236610',
      rating: 4.7,
    },
    {
      id: 6,
      name: 'Ergonomic Office Chair',
      price: 320,
      description: 'Breathable mesh back, adjustable lumbar support, and tilt control.',
      inStock: 18,
      discount: 10,
      imageUrl: 'https://dreamsfurniturebd.com/wp-content/uploads/2025/05/Dreams-ErgoMesh-Pro-Chair-6.webp',
      rating: 4.4,
    },
  ];
}
