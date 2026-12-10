import { Component, Input, OnChanges } from '@angular/core';
import { Evento, TipoEvento } from 'src/app/interfaces/evento.model';
import { inicioDoDia, mesmoDia } from 'src/app/service/eventos.service';

const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

interface DiaCalendario {
  data: Date;
  eventos: Evento[];
  tipos: TipoEvento[];
  passado: boolean;
  hoje: boolean;
}

@Component({
  selector: 'app-calendario',
  templateUrl: './calendario.component.html',
  styleUrls: ['./calendario.component.scss']
})
export class CalendarioComponent implements OnChanges {
  /** Todas as ocorrências, em ordem cronológica */
  @Input({ required: true }) ocorrencias: Evento[] = [];

  readonly diasDaSemana = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  readonly hoje = inicioDoDia(new Date());

  mes = new Date(this.hoje.getFullYear(), this.hoje.getMonth(), 1);
  /** Lado de onde o mês novo entra na animação */
  direcao: 'direita' | 'esquerda' | '' = '';
  selecionado: Date = this.hoje;
  vaziosAntes: number[] = [];
  dias: DiaCalendario[] = [];

  private porDia = new Map<string, Evento[]>();

  ngOnChanges(): void {
    this.porDia.clear();
    for (const o of this.ocorrencias) {
      const chave = this.chave(o.dataEvento);
      this.porDia.set(chave, [...(this.porDia.get(chave) ?? []), o]);
    }

    // Começa selecionando o próximo evento (e o mês dele)
    const proximo = this.ocorrencias.find(o => o.dataEvento >= this.hoje);
    if (proximo) {
      this.selecionado = inicioDoDia(proximo.dataEvento);
      this.mes = new Date(this.selecionado.getFullYear(), this.selecionado.getMonth(), 1);
    }
    this.montarMes();
  }

  get tituloMes(): string {
    return `${maiuscula(this.mes.toLocaleDateString('pt-BR', { month: 'long' }))} ${this.mes.getFullYear()}`;
  }

  get tituloDia(): string {
    return maiuscula(this.selecionado.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }));
  }

  get eventosSelecionados(): Evento[] {
    return this.porDia.get(this.chave(this.selecionado)) ?? [];
  }

  mudarMes(delta: number): void {
    this.direcao = delta > 0 ? 'direita' : 'esquerda';
    this.mes = new Date(this.mes.getFullYear(), this.mes.getMonth() + delta, 1);
    this.montarMes();
  }

  irParaHoje(): void {
    const destino = new Date(this.hoje.getFullYear(), this.hoje.getMonth(), 1);
    if (destino.getTime() !== this.mes.getTime()) this.direcao = destino > this.mes ? 'direita' : 'esquerda';
    this.mes = new Date(this.hoje.getFullYear(), this.hoje.getMonth(), 1);
    this.selecionado = this.hoje;
    this.montarMes();
  }

  selecionar(dia: DiaCalendario): void {
    this.selecionado = dia.data;
  }

  ehSelecionado(dia: DiaCalendario): boolean {
    return mesmoDia(dia.data, this.selecionado);
  }

  rotuloDia(dia: DiaCalendario): string {
    const data = dia.data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
    return dia.eventos.length ? `${data}, ${dia.eventos.length} evento(s)` : data;
  }

  /** Muda quando o mês muda: recria a grade para a animação rodar de novo */
  get chaveMes(): string[] {
    return [`${this.mes.getFullYear()}-${this.mes.getMonth()}`];
  }

  /** Muda quando o dia selecionado muda: recria a lista para a animação rodar de novo */
  get chaveDia(): string[] {
    return [this.chave(this.selecionado)];
  }

  private montarMes(): void {
    const ano = this.mes.getFullYear();
    const mes = this.mes.getMonth();
    const totalDias = new Date(ano, mes + 1, 0).getDate();

    this.vaziosAntes = Array(this.mes.getDay()).fill(0);
    this.dias = Array.from({ length: totalDias }, (_, i) => {
      const data = new Date(ano, mes, i + 1);
      const eventos = this.porDia.get(this.chave(data)) ?? [];
      return {
        data,
        eventos,
        tipos: [...new Set(eventos.map(e => e.tipo))],
        passado: data < this.hoje,
        hoje: mesmoDia(data, this.hoje),
      };
    });
  }

  private chave(data: Date): string {
    return `${data.getFullYear()}-${data.getMonth()}-${data.getDate()}`;
  }
}
