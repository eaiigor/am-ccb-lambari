import { Component, OnInit } from '@angular/core';
import { EventosData } from 'src/app/interfaces/eventosData.model';
import { EventoService, inicioDoDia } from 'src/app/service/eventos.service';

@Component({
  selector: 'app-reunioes-musicais',
  templateUrl: './reunioes-musicais.component.html',
  styleUrls: ['./reunioes-musicais.component.scss']
})
export class ReunioesMusicaisComponent implements OnInit {

  reunioes: (EventosData & { datas: Date[] })[] = [];
  readonly hoje = inicioDoDia(new Date());

  constructor(private eventoService: EventoService) { }

  ngOnInit(): void {
    this.reunioes = this.eventoService.receberReunioesMusicais().map(r => ({
      ...r,
      // só as datas que ainda não passaram
      datas: r.diasDeEvento.map(d => new Date(d)).filter(d => d >= this.hoje),
    }));
  }
}
