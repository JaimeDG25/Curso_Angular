import { CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, PercentPipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { Pipe1Pipe } from './pipe1.pipe';

@Component({
  selector: 'app-pipe1',
  standalone: true,
  imports: [UpperCasePipe,LowerCasePipe,DatePipe,CurrencyPipe,
    PercentPipe,DecimalPipe,Pipe1Pipe
    
  ],
  templateUrl: './pipe1.component.html',
  styleUrl: './pipe1.component.css'
})
export class Pipe1Component {
  fechaActual: Date = new Date();
  fecha: Date = new Date();
  valor=' UN NUEVO VALOR DETERMINADO COMO SI NADA ';
}
