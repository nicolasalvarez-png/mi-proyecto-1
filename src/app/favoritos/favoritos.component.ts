import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { Application, Page } from '@nativescript/core';
import { RouterExtensions } from '@nativescript/angular';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { DatosService, ElementoNovedad } from '../core/datos.service';
import { agregarLeerAhora } from '../core/store/leer-ahora.actions';

@Component({
  standalone: false,
  selector: 'ns-favoritos',
  templateUrl: './favoritos.component.html',
})
export class FavoritosComponent implements OnInit, OnDestroy {
  favoritos: ElementoNovedad[] = [];
  private sub?: Subscription;

  constructor(
    private datosService: DatosService,
    private store: Store,
    private page: Page,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.favoritos = [...this.datosService.obtenerFavoritos()];
    this.sub = this.datosService.favoritos$.subscribe((lista) => {
      this.favoritos = [...lista];
    });
    this.page.on(Page.navigatingToEvent, () => {
      this.favoritos = [...this.datosService.obtenerFavoritos()];
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onLeerAhora(item: ElementoNovedad): void {
    this.store.dispatch(agregarLeerAhora({ item }));
    new Toasty({ text: `Agregado a Leer ahora: ${item.titulo}` }).show();
    this.routerExtensions.navigate(['/home'], { clearHistory: true });
  }

  onQuitarFavorito(item: ElementoNovedad): void {
    this.datosService.toggleFavorito(item);
    new Toasty({ text: 'Quitado de favoritos' }).show();
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}