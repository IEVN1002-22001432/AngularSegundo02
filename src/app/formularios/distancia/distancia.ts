export class CalculadoraDistancias{
  x1!:number;
  x2!:number;
  y1!:number;
  y2!:number;

  calcularDistancia():number{
  let res = Math.sqrt(Math.pow((this.x2-this.x1), 2) + Math.pow((this.y2-this.y1), 2));

  return res;
  }
}
