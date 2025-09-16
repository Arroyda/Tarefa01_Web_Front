import { Component } from '@angular/core';

@Component({
  selector: 'app-apolice-seguro',
  standalone: false,
  templateUrl: './apolice-seguro.html',
  styleUrl: './apolice-seguro.css'
})
export class ApoliceSeguro {
  nome!: string;
  sexo!: string;
  idade!: number;
  valor!: number;
  resultado: string = '';

  calcular() {
    let apolice = 0;
    if (this.sexo === 'M' && this.idade <= 25) {
      apolice = this.valor * 0.15;
    } else if (this.sexo === 'M' && this.idade > 25) {
      apolice = this.valor * 0.10;
    } else if (this.sexo === 'F') {
      apolice = this.valor * 0.08;
    }
    this.resultado = `${this.nome}, o valor da apólice é R$ ${apolice.toFixed(2)}`;
  }
}

