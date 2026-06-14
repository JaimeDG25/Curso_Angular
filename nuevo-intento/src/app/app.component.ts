import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Navegacion1Component } from './navegacion/navegacion1/navegacion1.component';
import { Navegacion2Component } from './navegacion/navegacion2/navegacion2.component';
import { Componente1Component } from "./componentes/componente1/componente1.component";
import { Componente2Component } from "./componentes/componente2/componente2.component";
import { UpperCasePipe, DecimalPipe,DatePipe } from '@angular/common';
import { Pipe1Component } from "./pipes/pipe1/pipe1.component";
import { PruebaComponent } from './formulario/prueba/prueba.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, Navegacion1Component,
    Navegacion2Component, Componente1Component, Componente2Component,
    UpperCasePipe, DecimalPipe, DatePipe, Pipe1Component, PruebaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'nuevo-intento';
  dateToday: Date = new Date();
}
