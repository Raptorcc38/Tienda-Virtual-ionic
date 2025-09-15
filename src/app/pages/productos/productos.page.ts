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
  IonGrid,
  IonRow,
  IonCol,
  IonBadge,
  IonChip,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  IonButton
} from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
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
    IonGrid,
    IonRow,
    IonCol,
    IonBadge,
    IonChip,
    IonSpinner,
    IonRefresher,
    IonRefresherContent,
    IonButton
  ]
})
export class ProductosPage implements OnInit {
  productos: Product[] = [];
  categoria: string = '';
  loading = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.categoria = params['categoria'];
      this.loadProductos();
    });
  }

  loadProductos() {
    this.loading = true;
    this.error = null;
    
    const productObservable = this.categoria 
      ? this.productService.getProductsByCategory(this.categoria)
      : this.productService.getProducts();

    productObservable.subscribe({
      next: (productos) => {
        this.productos = productos;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar los productos';
        this.loading = false;
        console.error('Error loading products:', error);
      }
    });
  }

  onProductoClick(producto: Product) {
    this.router.navigate(['/detalle-producto', producto.id]);
  }

  onRefresh(event: any) {
    this.loadProductos();
    event.target.complete();
  }

  formatPrice(precio: number): string {
    return `$${precio.toFixed(2)}`;
  }

  formatCategoriaName(categoria: string): string {
    return categoria.charAt(0).toUpperCase() + categoria.slice(1).replace(/'/g, "'");
  }
}
