import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tnd',
  standalone: true
})
export class TndPipe implements PipeTransform {
  transform(value: number): string {
    return `${value.toFixed(0)} TND`;
  }
}
