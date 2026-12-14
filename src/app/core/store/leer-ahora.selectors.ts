import { createFeatureSelector, createSelector } from '@ngrx/store';
import { LeerAhoraState } from './leer-ahora.reducer';

export const selectLeerAhoraState = createFeatureSelector<LeerAhoraState>('leerAhora');

export const selectListaLeerAhora = createSelector(
  selectLeerAhoraState,
  (state) => state.lista
);