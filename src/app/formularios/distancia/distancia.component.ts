import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CalculadoraDistancias } from './distancia';

@Component({
  selector: 'app-distancia',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './distancia.component.html',
  styleUrl: './distancia.component.css'
})

export class DistanciaComponent {
  formulario!:FormGroup;
  resultado!:number;

  calculadora = new CalculadoraDistancias();

  constructor(){}

  ngOnInit():void{
    this.formulario = new FormGroup({
      x1:new FormControl(''),
      x2:new FormControl(''),
      y1:new FormControl(''),
      y2:new FormControl(''),
    });
  }


  Distancia():void{

    this.calculadora.x1 = this.formulario.value.x1;
    this.calculadora.x2 = this.formulario.value.x2;
    this.calculadora.y1 = this.formulario.value.y1;
    this.calculadora.y2 = this.formulario.value.y2;

    this.resultado = this.calculadora.calcularDistancia();
  }
}
