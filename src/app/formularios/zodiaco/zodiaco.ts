export class CalculadorZodiaco{
  signosNombre:string[]=[
    'Rata',
    'Buey',
    'Tigre',
    'Conejo',
    'Dragon',
    'Serpiente',
    'Caballo',
    'Cabra',
    'Mono',
    'Gallo',
    'Perro',
    'Cerdo'];

  signosURL:string[]=[
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Rata-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Buey-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Tigre-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Conejo-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Dragon-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Serpiente-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Caballo-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Cabra-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Mono-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Gallo-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Perro-768x657-1.jpg',
    'https://ccl.uanl.mx/wp-content/uploads/2023/10/06_horoscopo_chino_Cerdo-768x657-1.jpg',];

  dia!:number;
  mes!:number;
  ano!:number;
  nombre!:string;
  apaterno!:string;
  amaterno!:string;
  sexo!:string;

  CalcularZodiaco():[string, string]{
    let index = (this.ano - 1900) % 12;
    return [this.signosNombre[index], this.signosURL[index]]
  }

  CalcularEdad():number{
    let hoy = new Date();
    let edad = hoy.getFullYear() - this.ano;

    if(this.mes >= hoy.getMonth() && this.dia > hoy.getDate()){
      edad--;
    }
    return edad;
  }

  CalcularNombre():string{
    return this.nombre + " " + this.apaterno + " " + this.amaterno;
  }

  CalcularSexo():string{
    return this.sexo;
  }
}
