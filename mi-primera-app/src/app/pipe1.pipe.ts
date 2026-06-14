import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'miPipePersonalizado',
  standalone: true
})
export class Pipe1Pipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return 'Hola este es otro pipe'+value;
  }

}
