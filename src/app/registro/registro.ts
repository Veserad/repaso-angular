import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: false,
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  formRegistro: FormGroup
  constructor(private formularioFb: FormBuilder){
    this.formRegistro = this.formularioFb.group({
      nombre: ['',[Validators.required]],
      apellido: ['', [Validators.required]],
      email:['', [Validators.required]],
      contraseña: ['', [Validators.required, Validators.minLength(8)]]
    })
  }
  registrarUsuario(){
    console.log(this.formRegistro.value)
  }
}
