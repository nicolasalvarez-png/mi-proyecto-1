import { Component, OnInit } from '@angular/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Application, isAndroid } from '@nativescript/core';
import { DatosService } from '../core/datos.service';

@Component({
  selector: 'ns-novedades',
  standalone: false,
  templateUrl: './novedades.component.html',
  styleUrls: ['./novedades.component.css']
})
export class NovedadesComponent implements OnInit {
  listaItems: string[] = [];
  mensajePlataforma: string = 'Ejecutando en otra plataforma';

  constructor(private datosService: DatosService) {}

  ngOnInit(): void {
    this.listaItems = this.datosService.obtenerElementos();
    if (isAndroid) {
      this.mensajePlataforma = '¡Estás ejecutando esta app en Android!';
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}