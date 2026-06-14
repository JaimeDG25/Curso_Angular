import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'miPipePersonalizado',
  standalone: true
})
export class Pipe1Pipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return 'HOLA ESTE ES LA INICIACION DE UN PIPE: '+value;
  }

}
