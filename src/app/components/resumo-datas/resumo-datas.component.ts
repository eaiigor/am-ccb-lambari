import { Component, Input, OnChanges } from '@angular/core';
import { ResumoDasDatas, resumirDatas } from 'src/app/service/resumo-datas';

/** Caixinha com as datas do ano e o dia da semana de cada uma */
@Component({
  selector: 'app-resumo-datas',
  templateUrl: './resumo-datas.component.html',
  styleUrls: ['./resumo-datas.component.scss']
})
export class ResumoDatasComponent implements OnChanges {
  @Input({ required: true }) diasDeEvento: string[] = [];
  /** Texto usado só quando o evento não tem datas cadastradas */
  @Input() textoReserva = '';

  resumo?: ResumoDasDatas;

  ngOnChanges(): void {
    this.resumo = resumirDatas(this.diasDeEvento);
  }
}
