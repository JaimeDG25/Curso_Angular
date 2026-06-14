import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'miPipePersonalizado',
  standalone: true
})
export class Pipe1Pipe implements PipeTransform {

  transform(value: string): string {
    return `👽${value}👽`;
  }

}
