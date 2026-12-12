import { Component } from '@angular/core';

@Component({
  selector: 'ns-detalle-novedad',
  standalone: false,
  template: `
    <ActionBar title="Detalle"></ActionBar>
    <StackLayout class="p-20">
      <Label text="Segundo componente de la feature Novedades"></Label>
    </StackLayout>
  `
})
export class DetalleNovedadComponent {}