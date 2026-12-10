import { Component, OnInit } from '@angular/core';
import { Igreja } from 'src/app/interfaces/igrejas.model';
import { EventoService } from 'src/app/service/eventos.service';

const TODAS = 'Todas';

@Component({
  selector: 'app-ensaio-local',
  templateUrl: './ensaio-local.component.html',
  styleUrls: ['./ensaio-local.component.scss']
})
export class EnsaioLocalComponent implements OnInit {

  igrejas: Igreja[] = [];
  cidades: string[] = [];
  filtro = TODAS;
  /** Próxima data de ensaio de cada igreja (pelo id) */
  proximaData = new Map<number, Date>();

  constructor(private eventoService: EventoService) { }

  ngOnInit(): void {
    this.igrejas = this.eventoService.receberIgrejas();
    this.cidades = [TODAS, ...new Set(this.igrejas.map(i => i.cidade))];

    for (const o of this.eventoService.receberProximasOcorrencias()) {
      if (o.tipo === 'local' && !this.proximaData.has(o.idIgreja)) {
        this.proximaData.set(o.idIgreja, o.dataEvento);
      }
    }
  }

  get igrejasFiltradas(): Igreja[] {
    return this.filtro === TODAS ? this.igrejas : this.igrejas.filter(i => i.cidade === this.filtro);
  }
}
