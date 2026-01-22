import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductModel } from '../../models/product.model';
import { ProductService } from '../../service/product/product-service';
import { CartService } from '../../service/cart/cart-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  product?: ProductModel;
  quantity: number = 1;
  
  reviews: Array<{name: string, rating: number, date: string, comment: string}> = [];

  specifications: {[key: string]: string} = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.listProducts.find(p => p.id === id);
    
    if (!this.product) {
      this.router.navigate(['/home']);
    } else {
      this.loadSpecifications(id);
      this.loadReviews(id);
    }
  }

  loadReviews(productId: number) {
    const reviewsData: {[key: number]: Array<{name: string, rating: number, date: string, comment: string}>} = {
      1: [ // Ultrabook Pro 14
        {
          name: 'Nguyễn Hoàng Minh',
          rating: 5,
          date: '15/01/2026',
          comment: 'Laptop mỏng nhẹ, màn hình OLED tuyệt đẹp! Pin trâu, xử lý mượt mà. Rất đáng tiền cho dân văn phòng và sáng tạo.'
        },
        {
          name: 'Trần Thu Hương',
          rating: 4,
          date: '12/01/2026',
          comment: 'Thiết kế cao cấp, bàn phím gõ êm. Chỉ hơi nóng khi render video nặng, nhưng chấp nhận được với hiệu năng này.'
        },
        {
          name: 'Lê Quang Đạt',
          rating: 5,
          date: '10/01/2026',
          comment: 'Đã dùng 2 tuần, cực kỳ hài lòng! Màn hình 90Hz mượt, âm thanh hay. Sạc nhanh lắm, 1 tiếng full pin.'
        },
        {
          name: 'Phạm Thanh Tâm',
          rating: 5,
          date: '08/01/2026',
          comment: 'Laptop nhẹ nhất từng dùng nhưng cấu hình mạnh. Làm việc cả ngày không lo hết pin. Shop giao nhanh, đóng gói cẩn thận.'
        }
      ],
      2: [ // Nova X Flagship Phone
        {
          name: 'Võ Minh Tuấn',
          rating: 5,
          date: '16/01/2026',
          comment: 'Camera 200MP chụp cực nét! Màn hình 120Hz mượt như bơ. Pin trâu dùng cả ngày vẫn còn 30%. Đáng đồng tiền.'
        },
        {
          name: 'Đặng Thùy Linh',
          rating: 4,
          date: '13/01/2026',
          comment: 'Điện thoại đẹp, màu sắc sang trọng. Hơi to nặng một chút nhưng pin trâu nên chấp nhận được. Camera chụp đêm tốt.'
        },
        {
          name: 'Bùi Văn Hải',
          rating: 5,
          date: '11/01/2026',
          comment: 'Chơi game mượt max setting, không giật lag. Sạc nhanh 67W đỉnh thật, 30 phút đã 80%. Rất hài lòng!'
        },
        {
          name: 'Ngô Thị Mai',
          rating: 5,
          date: '07/01/2026',
          comment: 'Nâng cấp từ đời cũ, khác biệt rõ ràng. Màn hình đẹp, camera xịn, hiệu năng mạnh. Shop tư vấn nhiệt tình.'
        }
      ],
      3: [ // Pulse ANC Headphones
        {
          name: 'Hoàng Gia Bảo',
          rating: 5,
          date: '17/01/2026',
          comment: 'Chống ồn ANC tuyệt vời! Nghe nhạc bass sâu, treble trong. Pin 40 giờ không cần sạc liên tục. Rất đáng mua.'
        },
        {
          name: 'Lý Thanh Hà',
          rating: 4,
          date: '14/01/2026',
          comment: 'Tai nghe êm ái, đeo cả ngày không đau. Chống ồn tốt nhưng không bằng Sony/Bose. Giá này thì quá oke rồi.'
        },
        {
          name: 'Trịnh Quốc Anh',
          rating: 5,
          date: '09/01/2026',
          comment: 'Kết nối Bluetooth ổn định, multipoint tiện lợi. Âm thanh chi tiết, nghe podcast và nhạc đều hay. Recommend!'
        },
        {
          name: 'Vũ Hồng Nhung',
          rating: 5,
          date: '06/01/2026',
          comment: 'Lần đầu dùng tai nghe ANC, ấn tượng quá! Đi máy bay im ắng hẳn. Sạc nhanh 10 phút dùng được 5 giờ cực tiện.'
        }
      ],
      4: [ // Mechanical Keyboard
        {
          name: 'Đinh Văn Long',
          rating: 5,
          date: '18/01/2026',
          comment: 'Bàn phím cơ tuyệt vời cho dân code! Hot-swap tiện, thay switch dễ dàng. Keycap PBT chất lượng, gõ rất sướng tay.'
        },
        {
          name: 'Phan Thị Loan',
          rating: 4,
          date: '15/01/2026',
          comment: 'RGB đẹp mắt, nhiều hiệu ứng. Âm thanh gõ hơi to nhưng chất. Giá tốt cho bàn phím hot-swap như này.'
        },
        {
          name: 'Dương Minh Quân',
          rating: 5,
          date: '12/01/2026',
          comment: 'Gasket mount êm ái, foam chống ồn tốt. Build quality cao cấp. Dùng cả ngày gõ code không thấy mỏi tay.'
        },
        {
          name: 'Mai Thị Ngọc',
          rating: 5,
          date: '08/01/2026',
          comment: 'Bàn phím đẹp, compact vừa đủ. Bluetooth ổn định, pin trâu. Mode có dây cũng tốt. Đáng giá từng xu!'
        }
      ],
      5: [ // 4K Monitor
        {
          name: 'Lâm Hoàng Phúc',
          rating: 5,
          date: '19/01/2026',
          comment: 'Màn hình 34 inch đẹp mê ly! Độ phân giải 4K cực nét, màu sắc chuẩn. Làm việc multitask rất hiệu quả với 21:9.'
        },
        {
          name: 'Chu Thị Vân',
          rating: 4,
          date: '16/01/2026',
          comment: 'Màn hình đẹp, viền siêu mỏng. HDR600 xem phim đã mắt. Hơi lớn nhưng rất đáng nếu có chỗ đặt.'
        },
        {
          name: 'Tô Văn Thắng',
          rating: 5,
          date: '13/01/2026',
          comment: 'Designer thích mê! Màu sắc 98% DCI-P3 chuẩn chỉnh. USB-C 90W PD sạc luôn laptop, tiện lợi cực kỳ.'
        },
        {
          name: 'Kiều Thanh Tú',
          rating: 5,
          date: '10/01/2026',
          comment: 'Chơi game và làm việc đều ngon. Curved 34 inch nhìn rất đã. Cổng kết nối đầy đủ. Giá hơi cao nhưng xứng đáng.'
        }
      ],
      6: [ // Ergonomic Chair
        {
          name: 'Hồ Minh Khoa',
          rating: 5,
          date: '20/01/2026',
          comment: 'Ghế ngồi cực thoải mái! Lưng lưới thoáng mát, tựa lưng điều chỉnh được. Ngồi cả ngày không đau lưng nữa.'
        },
        {
          name: 'Đỗ Thu Thảo',
          rating: 4,
          date: '17/01/2026',
          comment: 'Ghế đẹp, chất liệu tốt. Tay vịn 4D tiện lợi. Hơi khó lắp ráp lúc đầu nhưng sau đó rất ổn.'
        },
        {
          name: 'Huỳnh Văn Nam',
          rating: 5,
          date: '14/01/2026',
          comment: 'Công thái học tốt, ngồi đúng tư thế. Synchro-tilt ngả vừa đủ. Đáng đầu tư cho sức khỏe lưng cột sống!'
        },
        {
          name: 'Trương Thị Lan',
          rating: 4,
          date: '11/01/2026',
          comment: 'Ghế êm ái, lưng lưới thoáng. Bánh xe im lặng. Tựa đầu có thì tốt hơn nhưng nhìn chung rất hài lòng.'
        }
      ]
    };
    this.reviews = reviewsData[productId] || [];
  }

  loadSpecifications(productId: number) {
    const specs: {[key: number]: {[key: string]: string}} = {
      1: {
        'Màn hình': '14" OLED 2.8K, 90Hz',
        'CPU': 'Intel Core Ultra 7 155H',
        'RAM': '16GB LPDDR5X',
        'Ổ cứng': '1TB PCIe Gen4 SSD',
        'Card đồ họa': 'Intel Arc Graphics',
        'Trọng lượng': '1.2kg',
        'Pin': '75Wh, sạc nhanh 65W'
      },
      2: {
        'Màn hình': '6.7" AMOLED 120Hz',
        'Chip': 'Snapdragon 8 Gen 3',
        'RAM': '12GB',
        'Bộ nhớ': '256GB',
        'Camera': '200MP + 50MP + 12MP',
        'Pin': '5000mAh, sạc nhanh 67W',
        'Hệ điều hành': 'Android 14'
      },
      3: {
        'Loại': 'Over-ear Wireless',
        'Kết nối': 'Bluetooth 5.3, Multipoint',
        'ANC': 'Hybrid Active Noise Cancellation',
        'Driver': '40mm Dynamic',
        'Pin': '40 giờ (ANC tắt)',
        'Sạc': 'USB-C, sạc nhanh 10 phút = 5 giờ',
        'Codec': 'LDAC, AAC, SBC'
      },
      4: {
        'Loại switch': 'Hot-swappable Mechanical',
        'Layout': 'TKL (87 phím)',
        'Keycap': 'PBT Double-shot',
        'Backlight': 'RGB Per-key',
        'Kết nối': 'USB-C có dây / Bluetooth 5.1',
        'Pin': '4000mAh (mode không dây)',
        'Tính năng': 'Gasket mount, foam dämpening'
      },
      5: {
        'Kích thước': '34 inch Curved (21:9)',
        'Độ phân giải': '3440 x 1440 (UWQHD)',
        'Tấm nền': 'IPS',
        'Tần số quét': '100Hz',
        'Độ sáng': 'HDR600 (600 nits)',
        'Màu sắc': '98% DCI-P3',
        'Cổng kết nối': 'USB-C 90W PD, HDMI 2.1, DP 1.4'
      },
      6: {
        'Loại': 'Ghế văn phòng công thái học',
        'Lưng': 'Lưới thoáng khí cao cấp',
        'Tựa lưng': 'Điều chỉnh độ cao và góc nghiêng',
        'Tay vịn': '4D (lên/xuống, trái/phải, xoay)',
        'Chân': 'Nhôm, bánh xe PU im lặng',
        'Trọng lượng tối đa': '150kg',
        'Tính năng': 'Ngả synchro-tilt, khóa vị trí'
      }
    };
    this.specifications = specs[productId] || {};
  }

  getFinalPrice(): number {
    if (!this.product) return 0;
    return this.product.price * (1 - this.product.discount / 100);
  }

  increaseQuantity() {
    if (this.product && this.quantity < this.product.inStock) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    if (this.product) {
      for (let i = 0; i < this.quantity; i++) {
        this.cartService.addToCart(this.product);
      }
      alert(`Đã thêm ${this.quantity} sản phẩm vào giỏ hàng!`);
      this.quantity = 1;
    }
  }

  buyNow() {
    if (this.product) {
      for (let i = 0; i < this.quantity; i++) {
        this.cartService.addToCart(this.product);
      }
      this.router.navigate(['/cart']);
    }
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
