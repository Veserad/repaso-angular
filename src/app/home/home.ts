import { Component } from '@angular/core';
import { Productos } from '../servicios/productos';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  ejemplo = 'Esto es un ejemplo';
  deshabilitar = false;
  cambiarEjemplo() {
    this.ejemplo = 'El ejemplo fue cambiado';
    this.deshabilitar = true;
  }
  resultado: number = 0;
  op1: number = 0;
  op2: number = 0;
  resultadoCss: string = 'resultado';
  sumar() {
    this.resultado = this.op1 + this.op2;
    // if(this.resultado < 0){
    //   this.resultadoCss = "resultado negativo"
    // }else if(this.resultado > 0){
    //   this.resultadoCss = "resultado positivo"
    // } else{
    //   this.resultadoCss = "resultado neutro"
    // }
    // switch (true) {
    //   case this.resultado < 0:
    //     this.resultadoCss = 'resultado negativo';
    //     break;
    //   case this.resultado > 0:
    //     this.resultadoCss = 'resultado positivo';
    //     break;
    //   default:
    //     this.resultadoCss = 'resultado neutro';
    //     break;
    // }
  }
  pokemones:any;
  // constructor(private productosService:Productos ){
  //   this.productosService.getAllPokemons().subscribe((response: any)=>{this.pokemones = response.results});
  // }

  //si lo quiero como promesas:

  // constructor(private productosService:Productos ){
  //   this.init();
  // }
  // async init(){
  //   try{
  //     this.pokemones = await this.productosService.getAllPokemons();
  //   } catch(err){
  //     console.log('Error fetching pokemons', err);
  //   }
  // }

  constructor(private productosService:Productos ){
    this.pokemones = this.productosService.getAllPokemons();
  }
}
