import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, ApplicationSettings, Page } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';

@Component({
  standalone: false,
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  nombreUsuario = 'Usuario Invitado';

  constructor(
    private routerExtensions: RouterExtensions,
    private page: Page
  ) {}

  ngOnInit(): void {
    this.cargarUsuario();
    // Refresca el nombre automáticamente al volver de editar-usuario
    this.page.on(Page.navigatingToEvent, () => {
      this.cargarUsuario();
    });
  }

  private cargarUsuario(): void {
    this.nombreUsuario = ApplicationSettings.getString('nombreUsuario', 'Usuario Invitado');
  }

  irAEditarUsuario(): void {
    this.routerExtensions.navigate(['/settings/editar-usuario'], {
      transition: { name: 'slideLeft' },
    });
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}