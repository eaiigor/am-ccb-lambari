import { Pipe, PipeTransform } from '@angular/core';

/** "assets/igrejas/x.jpg" -> "assets/igrejas/mini/x.jpg" (versão pequena, para listas e cards) */
@Pipe({ name: 'miniatura' })
export class MiniaturaPipe implements PipeTransform {
  transform(caminho: string | null | undefined): string {
    return (caminho ?? '').replace('assets/igrejas/', 'assets/igrejas/mini/');
  }
}
