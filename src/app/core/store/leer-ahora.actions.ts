import { createAction, props } from '@ngrx/store';
import { ElementoNovedad } from '../datos.service';

export const agregarLeerAhora = createAction(
  '[Favoritos] Agregar a Leer Ahora',
  props<{ item: ElementoNovedad }>()
);