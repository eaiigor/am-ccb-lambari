import { Component, OnInit } from '@angular/core';
import { Evento } from 'src/app/interfaces/evento.model';
import { EventoService } from 'src/app/service/eventos.service';

const QTD_PROXIMOS = 6;

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {

  ocorrencias: Evento[] = [];
  proximo?: Evento;
  proximosEventos: Evento[] = [];
  /** Quando há poucos eventos pela frente, avisa que as próximas datas ainda não saíram */
  poucosEventos = false;
  anoSeguinte = new Date().getFullYear() + 1;

  constructor(private eventoService: EventoService) { }

  ngOnInit(): void {
    this.ocorrencias = this.eventoService.receberOcorrencias();
    const futuros = this.eventoService.receberProximasOcorrencias();
    this.proximo = futuros[0];
    this.proximosEventos = futuros.slice(0, QTD_PROXIMOS);
    this.poucosEventos = futuros.length < QTD_PROXIMOS;
  }
}
