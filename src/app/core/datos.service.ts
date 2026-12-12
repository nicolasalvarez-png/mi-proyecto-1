import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DatosService {
  private elementos: string[] = ['Elemento 1', 'Elemento 2', 'Elemento 3'];

  obtenerElementos(): string[] {
    return this.elementos;
  }

  agregarElemento(item: string): void {
    this.elementos.push(item);
  }
}