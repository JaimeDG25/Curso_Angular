import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserComponent } from './user/user.component';
import { Pipe1Pipe } from './pipe1.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,UserComponent,Pipe1Pipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Mi primera app en Angular ';
  saludo= 'Este sera un saludo como cualquier otro';
  valor=' UN NUEVO VALOR DETERMINADO COMO SI NADA ';
}
