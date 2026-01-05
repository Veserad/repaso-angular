import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Registro } from './registro/registro';
import { Detalles } from './detalles/detalles';

const routes: Routes = [
  {path:"", component:Home},
  {path:"registro", component:Registro},
  {path:"pokemon/:id", component: Detalles}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
