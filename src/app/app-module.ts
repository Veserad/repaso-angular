import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Registro } from './registro/registro';
import { HttpClientModule } from '@angular/common/http';
import { NavBar } from './nav-bar/nav-bar';
import { Detalles } from './detalles/detalles';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    App,
    Home,
    Registro,
    NavBar,
    Detalles
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, // Importar FormsModule para el enlace de datos (two-way data binding)
    ReactiveFormsModule, // Importar ReactiveFormsModule para formularios reactivos
    HttpClientModule // Importar HttpClientModule para realizar solicitudes HTTP
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
