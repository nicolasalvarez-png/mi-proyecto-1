import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { NovedadesRoutingModule } from './novedades-routing.module';
import { NovedadesComponent } from './novedades.component';
import { DetalleNovedadComponent } from './detalle-novedad.component';
import { MinLengthCustomDirective } from './min-length-custom.directive';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    NovedadesRoutingModule,
  ],
  declarations: [NovedadesComponent, DetalleNovedadComponent, MinLengthCustomDirective],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NovedadesModule {}