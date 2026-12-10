import { Component, OnInit } from '@angular/core';
import { ReuniaoMusical } from 'src/app/interfaces/reuniaoMusical.model';
import { EventoService, inicioDoDia } from 'src/app/service/eventos.service';

@Component({
  selector: 'app-reunioes-musicais',
  templateUrl: './reunioes-musicais.component.html',
  styleUrls: ['./reunioes-musicais.component.scss']
})
export class ReunioesMusicaisComponent implements OnInit {

  reunioes: (ReuniaoMusical & { datas: Date[] })[] = [];
  readonly hoje = inicioDoDia(new Date());

  constructor(private eventoService: EventoService) { }

  ngOnInit(): void {
    this.reunioes = this.eventoService.receberReunioesMusicais().map(r => ({
      ...r,
      datas: r.data.map(d => new Date(d)),
    }));
  }
}
