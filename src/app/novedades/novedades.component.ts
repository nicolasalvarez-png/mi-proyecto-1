import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, Dialogs, isAndroid, View } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { DatosService, ElementoNovedad } from '../core/datos.service';

@Component({
  selector: 'ns-novedades',
  standalone: false,
  templateUrl: './novedades.component.html',
  styleUrls: ['./novedades.component.css'],
})
export class NovedadesComponent implements OnInit {
  @ViewChild('iconoAnimado', { static: false }) iconoAnimado!: ElementRef<View>;

  textoBusqueda = '';
  mensajePlataforma = 'Ejecutando en multiplataforma';
  items: ElementoNovedad[] = [];
  itemsFiltrados: ElementoNovedad[] = [];

  constructor(
    private datosService: DatosService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    if (isAndroid) {
      this.mensajePlataforma = '¡Estás en Android!';
    }
    this.cargarDesdeApi('');
  }

  filtrar(): void {
    this.cargarDesdeApi(this.textoBusqueda);
  }

  private cargarDesdeApi(termino: string): void {
    this.datosService.buscarNovedadesApi(termino).subscribe({
      next: (resultados) => {
        this.items = resultados;
        this.itemsFiltrados = [...resultados];
      },
      error: () => {
        const q = termino.toLowerCase().trim();
        const locales = this.datosService.obtenerElementos();
        this.itemsFiltrados = q
          ? locales.filter(
              (i) =>
                i.titulo.toLowerCase().includes(q) ||
                i.categoria.toLowerCase().includes(q)
            )
          : [...locales];
        this.mostrarToast('Sin conexión al servidor Express; mostrando caché local');
      },
    });
  }

onToggleFavorito(item: ElementoNovedad): void {
    const agregado = this.datosService.toggleFavorito(item);
    this.mostrarToast(
      agregado
        ? `Guardado en favoritos: ${item.titulo}`
        : `Quitado de favoritos: ${item.titulo}`
    );
  }

  esFavorito(id: number): boolean {
    return this.datosService.esFavorito(id);
  }

  irADetalle(id: number): void {
    this.routerExtensions.navigate(['/novedades/detalle', id], {
      transition: { name: 'slideLeft' },
    });
  }

  onPullToRefresh(args: any): void {
    const pullRefresh = args.object;
    setTimeout(() => {
      const nuevo = this.datosService.agregarElementoAleatorio();
      this.itemsFiltrados = [nuevo, ...this.itemsFiltrados];
      pullRefresh.refreshing = false;
      this.mostrarToast(`Agregado: ${nuevo.titulo}`);
    }, 800);
  }

  cambiarCategoria(item: ElementoNovedad, event: any): void {
    if (event && event.stopPropagation) {
      event.stopPropagation();
    }

    Dialogs.action({
      title: 'Seleccionar nueva categoría',
      message: `Categoría actual: ${item.categoria}`,
      cancelButtonText: 'Cancelar',
      actions: ['Hardware', 'IoT', 'Software', 'Redes'],
    }).then((seleccion) => {
      if (seleccion && seleccion !== 'Cancelar') {
        item.categoria = seleccion;
        this.mostrarToast(`Categoría actualizada a ${seleccion}`);
      }
    });
  }

  onDoubleTapIcono(): void {
    const view = this.iconoAnimado.nativeElement;
    view
      .animate({
        rotate: 360,
        scale: { x: 1.4, y: 1.4 },
        duration: 400,
      })
      .then(() =>
        view.animate({
          rotate: 0,
          scale: { x: 1, y: 1 },
          duration: 300,
        })
      );
    this.mostrarToast('¡Doble toque detectado con animación!');
  }

  onLongPressIcono(): void {
    this.mostrarToast('Pulsación larga (longPress) detectada');
  }

  private mostrarToast(mensaje: string): void {
    new Toasty({ text: mensaje }).show();
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}