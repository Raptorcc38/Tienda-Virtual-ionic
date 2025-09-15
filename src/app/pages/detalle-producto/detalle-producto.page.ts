import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonImg,
  IonBadge,
  IonChip,
  IonSpinner,
  IonButton,
  IonGrid,
  IonRow,
  IonCol,
  IonText
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.page.html',
  styleUrls: ['./detalle-producto.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonImg,
    IonBadge,
    IonChip,
    IonSpinner,
    IonButton,
    IonText
  ]
})
export class DetalleProductoPage implements OnInit {
  producto: Product | null = null;
  loading = true;
  error: string | null = null;
  productoId: number = 0;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.productoId = +params['id'];
      this.loadProducto();
    });
  }

  loadProducto() {
    this.loading = true;
    this.error = null;
    
    this.productService.getProductById(this.productoId).subscribe({
      next: (producto) => {
        this.producto = producto;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar el producto';
        this.loading = false;
        console.error('Error loading product:', error);
      }
    });
  }

  formatPrice(precio: number): string {
    return `$${precio.toFixed(2)}`;
  }

  formatCategoriaName(categoria: string): string {
    return categoria.charAt(0).toUpperCase() + categoria.slice(1).replace(/'/g, "'");
  }

  generateStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) {
      stars += '☆';
    }
    return stars;
  }
}
