import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { map, Observable } from 'rxjs';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { ElementoNovedad } from '../core/datos.service';
import { selectLeerAhoraState } from '../core/store/leer-ahora.selectors';

@Component({
  standalone: false,
  selector: 'ns-home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  leerAhora$!: Observable<ElementoNovedad[]>;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.leerAhora$ = this.store
      .select(selectLeerAhoraState)
      .pipe(map((state: any) => state?.items ?? state?.lista ?? []));
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}