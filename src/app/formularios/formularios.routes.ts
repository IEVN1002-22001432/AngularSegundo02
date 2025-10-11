import { Routes } from '@angular/router';

export default[
  {
    path:'multiplicacion',
    loadComponent:()=>import('./multiplicacion/multiplicacion.component'),
  },
  {
    path:'distancia',
    loadComponent:()=>import('./distancia/distancia.component'),
  },
  {
    path:'zodiaco',
    loadComponent:()=>import('./zodiaco/zodiaco.component'),
  }
]
