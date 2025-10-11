import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { CalculadorZodiaco } from './zodiaco';

@Component({
  selector: 'app-zodiaco',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './zodiaco.component.html',
  styleUrl: './zodiaco.component.css'
})
export class ZodiacoComponent {
  formulario!:FormGroup;
  calculadoraZodiaco = new CalculadorZodiaco();

  ngOnInit(){
    this.formulario = new FormGroup({
      nombre:new FormControl(''),
      apaterno:new FormControl(''),
      amaterno:new FormControl(''),
      dia:new FormControl(''),
      mes:new FormControl(''),
      ano:new FormControl(''),
      sexo:new FormControl('')
    });
  }

  signo:string = '';
  imagenURL!:string;
  nombre!:string;
  edad!:string;
  prueba!:string;
  sexo!:string;

  Imprimir():void{
    this.calculadoraZodiaco.dia = this.formulario.value.dia;
    this.calculadoraZodiaco.mes = this.formulario.value.mes;
    this.calculadoraZodiaco.ano = this.formulario.value.ano;
    this.calculadoraZodiaco.nombre = this.formulario.value.nombre;
    this.calculadoraZodiaco.apaterno = this.formulario.value.apaterno;
    this.calculadoraZodiaco.amaterno = this.formulario.value.amaterno;
    this.calculadoraZodiaco.sexo = this.formulario.value.sexo;

    [this.signo, this.imagenURL] = this.calculadoraZodiaco.CalcularZodiaco();

    this.edad = this.calculadoraZodiaco.CalcularEdad().toString();

    this.nombre = this.calculadoraZodiaco.CalcularNombre();

    this.sexo = this.calculadoraZodiaco.CalcularSexo();
  }
}
