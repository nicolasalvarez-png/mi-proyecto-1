import { createReducer, on } from '@ngrx/store';
import { ElementoNovedad } from '../datos.service';
import { agregarLeerAhora } from './leer-ahora.actions';

export interface LeerAhoraState {
  lista: ElementoNovedad[];
}

export const initialState: LeerAhoraState = {
  lista: [],
};

export const leerAhoraReducer = createReducer(
  initialState,
  on(agregarLeerAhora, (state, { item }) => {
    const existe = state.lista.some((x) => x.id === item.id);
    return existe ? state : { ...state, lista: [...state.lista, item] };
  })
);