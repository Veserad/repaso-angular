import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Productos } from '../servicios/productos';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-detalles',
  standalone: false,
  templateUrl: './detalles.html',
  styleUrl: './detalles.css',
})
export class Detalles {
  pokemon!: any;
  loading = true;
  constructor(private activatedRoute: ActivatedRoute, private productosService: Productos, 
    private cdr: ChangeDetectorRef) {//inyeccion de dependencias
    this.init();
  }
  async init() {
    try {
      const id = this.activatedRoute.snapshot.paramMap.get('id');
      console.log('ID recibido en detalles:', id);
      if (id) {
        this.pokemon = await this.productosService.getPokemonById(id);
        console.log('Detalles del pokemon:', this.pokemon);
      }
      this.loading = false;
    } catch (error) {
      console.error('Error al cargar los detalles del pokemon:', error);
    } finally {
      this.loading = false;
      this.cdr.detectChanges();  //forzar la deteccion de cambios
    }
  }
}

// ngOnInit():void {
//   const id:any = this.activatedRoute.snapshot.paramMap.get('id');
//   this.productosService.getPokemonById(id).subscribe({
//     next: (data) => {
//       this.pokemon = data;
//       this.loading = false;
//       console.log("Detalles del pokemon:", this.pokemon)
//     },
//     error: (err) => {
//       console.error(err);
//       this.loading = false;
//     },
//   });
// }
