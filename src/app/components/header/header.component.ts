import { Component } from '@angular/core';
import { Router } from '@angular/router';

export const ID_ENSAIO_REGIONAL = 17;

type Aba = 'agenda' | 'igrejas' | 'regional' | 'reunioes';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  itens: { chave: Aba, titulo: string, curto: string, icone: string, rota: string }[] = [
    { chave: 'agenda', titulo: 'Agenda', curto: 'Agenda', icone: 'mdi-calendar-month-outline', rota: '/' },
    { chave: 'igrejas', titulo: 'Ensaios locais', curto: 'Igrejas', icone: 'mdi-church-outline', rota: '/ensaio-local' },
    { chave: 'regional', titulo: 'Ensaio regional', curto: 'Regional', icone: 'mdi-account-group-outline', rota: `/detalhes-localidade/${ID_ENSAIO_REGIONAL}` },
    { chave: 'reunioes', titulo: 'Reuniões', curto: 'Reuniões', icone: 'mdi-account-music-outline', rota: '/reunioes-musicais' },
  ];

  constructor(private router: Router) { }

  get ativo(): Aba {
    const url = this.router.url.split(/[?#]/)[0];
    if (url === `/detalhes-localidade/${ID_ENSAIO_REGIONAL}`) return 'regional';
    if (url.startsWith('/detalhes-localidade') || url.startsWith('/ensaio-local')) return 'igrejas';
    if (url.startsWith('/reunioes-musicais')) return 'reunioes';
    return 'agenda';
  }
}
