import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { ApplicationSettings } from '@nativescript/core';
import { Toasty } from '@triniwiz/nativescript-toasty';

@Component({
  standalone: false,
  selector: 'EditarUsuario',
  templateUrl: './editar-usuario.component.html',
})
export class EditarUsuarioComponent implements OnInit {
  nuevoNombre = '';

  constructor(private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.nuevoNombre = ApplicationSettings.getString('nombreUsuario', 'Usuario Invitado');
  }

  guardar(): void {
    const limpio = this.nuevoNombre.trim();
    if (!limpio) {
      new Toasty({ text: 'Ingresa un nombre válido' }).show();
      return;
    }
    ApplicationSettings.setString('nombreUsuario', limpio);
    new Toasty({ text: 'Nombre guardado en ApplicationSettings' }).show();
    this.routerExtensions.back();
  }

  cancelar(): void {
    this.routerExtensions.back();
  }
}