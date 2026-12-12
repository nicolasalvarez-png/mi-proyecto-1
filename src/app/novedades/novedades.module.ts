import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { NovedadesRoutingModule } from './novedades-routing.module';
import { NovedadesComponent } from './novedades.component';
import { DetalleNovedadComponent } from './detalle-novedad.component';

@NgModule({
  imports: [NativeScriptCommonModule, NovedadesRoutingModule],
  declarations: [NovedadesComponent, DetalleNovedadComponent],
  schemas: [NO_ERRORS_SCHEMA]
})
export class NovedadesModule {}