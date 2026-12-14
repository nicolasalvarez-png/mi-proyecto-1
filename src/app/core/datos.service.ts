import { Injectable } from '@angular/core';

export interface ElementoNovedad {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
}

@Injectable({
  providedIn: 'root',
})
export class DatosService {
  private elementos: ElementoNovedad[] = [
    {
      id: 1,
      titulo: 'Elemento 1',
      descripcion: 'Mantenimiento preventivo y diagnóstico de equipos',
      categoria: 'Hardware',
    },
    {
      id: 2,
      titulo: 'Elemento 2',
      descripcion: 'Monitoreo de sensores y telemetría IoT',
      categoria: 'IoT',
    },
    {
      id: 3,
      titulo: 'Elemento 3',
      descripcion: 'Aplicación multiplataforma con NativeScript y Angular',
      categoria: 'Software',
    },
  ];

  obtenerElementos(): ElementoNovedad[] {
    return this.elementos;
  }

  obtenerElementoPorId(id: number): ElementoNovedad | undefined {
    return this.elementos.find((e) => e.id === id);
  }

  agregarElemento(titulo: string, descripcion = 'Elemento agregado manualmente', categoria = 'General'): void {
    const nuevoId = this.elementos.length > 0 ? Math.max(...this.elementos.map((e) => e.id)) + 1 : 1;
    this.elementos.unshift({ id: nuevoId, titulo, descripcion, categoria });
  }

  agregarElementoAleatorio(): ElementoNovedad {
    const categorias = ['Hardware', 'IoT', 'Software', 'Redes'];
    const nuevoId = this.elementos.length > 0 ? Math.max(...this.elementos.map((e) => e.id)) + 1 : 1;
    const categoria = categorias[Math.floor(Math.random() * categorias.length)];
    const nuevo: ElementoNovedad = {
      id: nuevoId,
      titulo: `Elemento #${nuevoId}`,
      descripcion: `Registro generado aleatoriamente desde el servicio (${categoria})`,
      categoria,
    };
    this.elementos.unshift(nuevo);
    return nuevo;
  }
}