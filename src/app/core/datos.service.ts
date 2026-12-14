import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { ApplicationSettings } from '@nativescript/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { APP_CONFIG } from './app.config';

export interface ElementoNovedad {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
}

const FAVORITOS_KEY = 'favoritosGuardados';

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

  private favoritosSubject = new BehaviorSubject<ElementoNovedad[]>(this.cargarFavoritosIniciales());
  favoritos$ = this.favoritosSubject.asObservable();

  constructor(private http: HttpClient) {}

  private cargarFavoritosIniciales(): ElementoNovedad[] {
    try {
      const raw = ApplicationSettings.getString(FAVORITOS_KEY, '[]');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private guardarFavoritos(lista: ElementoNovedad[]): void {
    ApplicationSettings.setString(FAVORITOS_KEY, JSON.stringify(lista));
    this.favoritosSubject.next(lista);
  }

  obtenerFavoritos(): ElementoNovedad[] {
    return this.favoritosSubject.value;
  }

  buscarNovedadesApi(termino: string = ''): Observable<ElementoNovedad[]> {
    let params = new HttpParams();
    if (termino && termino.trim().length > 0) {
      params = params.set('q', termino.trim());
    }

    const headers = new HttpHeaders({
      'ngrok-skip-browser-warning': 'true',
    });

    return this.http
      .get<ElementoNovedad[]>(APP_CONFIG.NGROK_URL, { params, headers })
      .pipe(
        tap((resultados) => {
          if (resultados && resultados.length > 0) {
            this.elementos = resultados;
          }
        })
      );
  }

  toggleFavorito(item: ElementoNovedad): boolean {
    const actuales = this.favoritosSubject.value;
    const existe = actuales.some((f) => f.id === item.id);

    if (existe) {
      this.guardarFavoritos(actuales.filter((f) => f.id !== item.id));
      return false;
    } else {
      this.guardarFavoritos([...actuales, { ...item }]);
      return true;
    }
  }

  esFavorito(id: number): boolean {
    return this.favoritosSubject.value.some((f) => f.id === id);
  }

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