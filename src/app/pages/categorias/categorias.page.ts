import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonList, 
  IonItem, 
  IonLabel, 
  IonChip,
  IonSpinner,
  IonRefresher,
  IonRefresherContent,
  IonButton
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonChip,
    IonSpinner,
    IonRefresher,
    IonRefresherContent,
    IonButton
  ]
})
export class CategoriasPage implements OnInit {
  categorias: string[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCategorias();
  }

  loadCategorias() {
    this.loading = true;
    this.error = null;
    
    this.productService.getCategories().subscribe({
      next: (categorias) => {
        this.categorias = categorias;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Error al cargar las categorías';
        this.loading = false;
        console.error('Error loading categories:', error);
      }
    });
  }

  onCategoriaClick(categoria: string) {
    this.router.navigate(['/productos', categoria]);
  }

  onRefresh(event: any) {
    this.loadCategorias();
    event.target.complete();
  }

  formatCategoriaName(categoria: string): string {
    return categoria.charAt(0).toUpperCase() + categoria.slice(1).replace(/'/g, "'");
  }
}