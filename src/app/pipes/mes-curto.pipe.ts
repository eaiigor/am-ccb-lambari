import { Pipe, PipeTransform } from '@angular/core';

/** Data -> "dez" (mês abreviado, sem ponto) */
@Pipe({ name: 'mesCurto' })
export class MesCurtoPipe implements PipeTransform {
  transform(data: Date | string | null | undefined): string {
    if (!data) return '';
    return new Date(data).toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  }
}
