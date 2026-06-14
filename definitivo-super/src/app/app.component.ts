import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Pagina1Component } from "./navegacion/pagina1/pagina1.component";
import { Prueba1Component } from "./components/prueba1/prueba1.component";
import { Prueba2Component } from "./components/prueba2/prueba2.component";
import { UpperCasePipe, DecimalPipe,DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Importa FormsModule
import { CommonModule } from '@angular/common'; // Importa CommonModule para usar *ngIf

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, RouterLink, 
    Pagina1Component, Prueba1Component, Prueba2Component,
    UpperCasePipe,DecimalPipe,DatePipe,
    FormsModule,CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'definitivo-super';
  dateToday: Date = new Date();
  submitted = false;
  user = { name: '', email: '' };

  onSubmit(form: any) {
    this.submitted = true;
    this.user.name = form.value.name;
    this.user.email = form.value.email;
  }
}
