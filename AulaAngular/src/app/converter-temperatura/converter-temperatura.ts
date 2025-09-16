import { Component } from '@angular/core';

@Component({
  selector: 'app-converter-temperatura',
  standalone: false,
  templateUrl: './converter-temperatura.html',
  styleUrl: './converter-temperatura.css'
})
export class ConverterTemperatura {
  celsius!: number;
  fahrenheit!: number;
  kelvin!: number;

  converter() {
    this.fahrenheit = (this.celsius * 9/5) + 32;
    this.kelvin = this.celsius + 273.15;
  }
}
