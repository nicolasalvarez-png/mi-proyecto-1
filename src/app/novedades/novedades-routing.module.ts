import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { NovedadesComponent } from './novedades.component';
import { DetalleNovedadComponent } from './detalle-novedad.component';

const routes: Routes = [
  { path: '', component: NovedadesComponent },
  { path: 'detalle/:id', component: DetalleNovedadComponent },
  { path: 'detalle', component: DetalleNovedadComponent },
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class NovedadesRoutingModule {}