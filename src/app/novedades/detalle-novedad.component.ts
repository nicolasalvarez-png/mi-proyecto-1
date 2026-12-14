import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { DatosService, ElementoNovedad } from '../core/datos.service';

@Component({
  selector: 'ns-detalle-novedad',
  standalone: false,
  template: `
    <ActionBar [title]="elemento?.titulo || 'Detalle de Novedad'">
      <NavigationButton text="Atrás" android.systemIcon="ic_menu_back" (tap)="volver()"></NavigationButton>
    </ActionBar>

    <StackLayout class="p-20" *ngIf="elemento">
      <Label [text]="elemento.titulo" class="h2 font-weight-bold m-b-10"></Label>
      <Label [text]="'Categoría: ' + elemento.categoria" class="h3 text-primary m-b-15"></Label>
      <Label text="Editar descripción (Two-Way Binding):" class="footnote m-b-5"></Label>
      <TextField [(ngModel)]="elemento.descripcion" class="input input-border m-b-15"></TextField>
      <Label [text]="'Vista previa: ' + elemento.descripcion" class="body" textWrap="true"></Label>
    </StackLayout>
  `,
})
export class DetalleNovedadComponent implements OnInit {
  elemento?: ElementoNovedad;

  constructor(
    private route: ActivatedRoute,
    private datosService: DatosService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.elemento = id ? this.datosService.obtenerElementoPorId(id) : this.datosService.obtenerElementos()[0];
  }

  volver(): void {
    this.routerExtensions.back();
  }
}