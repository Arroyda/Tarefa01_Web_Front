import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';
import { Imc } from './imc/imc';
import { ConverterTemperatura } from './converter-temperatura/converter-temperatura';
import { ApoliceSeguro } from './apolice-seguro/apolice-seguro';
import { CalcularMedia } from './calcular-media/calcular-media';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'imc', component: Imc},  
  { path: 'converter-temperatura', component: ConverterTemperatura},  
  { path: 'apolice-seguro', component: ApoliceSeguro},
  { path: 'calcular-media', component: CalcularMedia},
  { path: '**', component: PaginaNaoEncontrada }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
