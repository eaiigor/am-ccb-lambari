import { Component, Input } from '@angular/core';
import { Evento } from 'src/app/interfaces/evento.model';

const ROTULOS = { local: 'Ensaio local', regional: 'Ensaio regional', reuniao: 'Reunião' };

/** Card de um evento: mostra a data (modo "data") ou só o horário (modo "hora") */
@Component({
  selector: 'app-evento-item',
  templateUrl: './evento-item.component.html',
  styleUrls: ['./evento-item.component.scss']
})
export class EventoItemComponent {
  @Input({ required: true }) evento!: Evento;
  @Input() modo: 'data' | 'hora' = 'data';

  get rotulo(): string {
    return ROTULOS[this.evento.tipo];
  }

  /** Reuniões mostram o nome da reunião; ensaios, o nome da igreja */
  get titulo(): string {
    return this.evento.tipo === 'reuniao' ? this.evento.nomeEvento : this.evento.nomeLocalidade;
  }

  /** "segunda", "terça"... (sem o "-feira", para caber no celular) */
  get diaDaSemana(): string {
    return this.evento.dataEvento.toLocaleDateString('pt-BR', { weekday: 'long' }).replace('-feira', '');
  }

  get subtituloHora(): string {
    return this.evento.tipo === 'reuniao' ? this.evento.nomeLocalidade : this.evento.cidade;
  }
}
