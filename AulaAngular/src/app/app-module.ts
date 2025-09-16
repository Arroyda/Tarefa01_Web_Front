import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { MenuSuperior } from './menu-superior/menu-superior';
import { Destaque } from './destaque/destaque';
import { NgbCarouselModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Home } from './home/home';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';
import { FormsModule } from '@angular/forms';
import { Imc } from './imc/imc';
import { ConverterTemperatura } from './converter-temperatura/converter-temperatura';
import { ApoliceSeguro } from './apolice-seguro/apolice-seguro';
import { CalcularMedia } from './calcular-media/calcular-media';

@NgModule({
  declarations: [
    App,
    MenuSuperior,
    Destaque,
    Home,
    PaginaNaoEncontrada,
    Imc,
    ConverterTemperatura,
    ApoliceSeguro,
    CalcularMedia
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    NgbCarouselModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
