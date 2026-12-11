import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EventoService, inicioDoDia } from 'src/app/service/eventos.service';
import { EventosData } from 'src/app/interfaces/eventosData.model';
import { baixarIcs, gerarIcs, linkWhatsApp, nomeDoArquivo } from 'src/app/service/compartilhar';

@Component({
  selector: 'app-detalhes-localidade',
  templateUrl: './detalhes-localidade.component.html',
  styleUrls: ['./detalhes-localidade.component.scss']
})
export class DetalhesLocalidadeComponent implements OnInit {

  evento: EventosData | undefined;
  datas: Date[] = [];
  proximaData: Date | undefined;
  mapaUrl = '';
  regional = false;
  readonly hoje = inicioDoDia(new Date());

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private eventoService: EventoService,
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.evento = this.eventoService.receberEventoPorId(Number(params['id']));
      if (!this.evento) return;

      // só as datas que ainda não passaram (a de hoje continua aparecendo)
      this.datas = this.evento.diasDeEvento.map(d => new Date(d)).filter(d => d >= this.hoje);
      this.proximaData = this.datas[0];
      this.mapaUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(this.evento.endereco);
      this.regional = this.eventoService.tipoDoEvento(this.evento) === 'regional';
    });
  }

  /** Endereço desta página, para compartilhar */
  get link(): string {
    return window.location.origin + this.router.url;
  }

  get whatsapp(): string {
    return this.evento ? linkWhatsApp(this.evento, this.proximaData, this.link) : '';
  }

  adicionarNaAgenda(): void {
    if (!this.evento || !this.proximaData) return;
    baixarIcs(gerarIcs(this.evento, this.proximaData, this.link), nomeDoArquivo(this.evento));
  }

  telefone(contato: string): string {
    return 'tel:' + contato.replace(/\D/g, '');
  }

  voltar(): void {
    // Se a pessoa abriu o link direto, não há para onde voltar: vai para a agenda
    if (window.history.length > 1) this.location.back();
    else this.router.navigate(['/']);
  }
}
