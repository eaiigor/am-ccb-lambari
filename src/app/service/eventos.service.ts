import { Injectable } from '@angular/core';
import { eventsData } from '../data/events.data';
import { EventosData } from '../interfaces/eventosData.model';
import { ReuniaoMusical } from '../interfaces/reuniaoMusical.model';
import { reunioesMusicaisData } from '../data/reunioesMusicais.data';
import { Igreja } from '../interfaces/igrejas.model';
import { localidades } from '../data/localidades.data';
import { Evento, TipoEvento } from '../interfaces/evento.model';

@Injectable({
    providedIn: 'root'
})
export class EventoService {

    private eventos: EventosData[] = eventsData;
    private reunioesMusicais: ReuniaoMusical[] = reunioesMusicaisData;
    private igrejas: Igreja[] = localidades;

    receberTodosEventos(): EventosData[] {
        return this.eventos;
    }

    receberEventoPorId(id: number): EventosData | undefined {
        return this.eventos.find(evento => evento.id === id);
    }

    receberReunioesMusicais(): ReuniaoMusical[] {
        return this.reunioesMusicais;
    }

    receberIgrejas(): Igreja[] {
        return this.igrejas;
    }

    tipoDoEvento(evento: EventosData): TipoEvento {
        if (evento.tipoEvento === 1) return 'local';
        return evento.nome === 'Ensaio Regional' ? 'regional' : 'reuniao';
    }

    /** Todas as datas de todos os eventos, em ordem cronológica */
    receberOcorrencias(): Evento[] {
        return this.eventos
            .flatMap(evento => evento.diasDeEvento.map(data => ({
                idIgreja: evento.id,
                nomeEvento: evento.nome,
                nomeLocalidade: evento.localidade,
                cidade: evento.cidade,
                dataEvento: new Date(data),
                imgIgreja: evento.imgIgreja,
                tipo: this.tipoDoEvento(evento),
            })))
            .sort((a, b) => a.dataEvento.getTime() - b.dataEvento.getTime());
    }

    /** Ocorrências de hoje em diante */
    receberProximasOcorrencias(): Evento[] {
        const hoje = inicioDoDia(new Date());
        return this.receberOcorrencias().filter(o => o.dataEvento >= hoje);
    }
}

export function inicioDoDia(data: Date): Date {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate());
}

export function mesmoDia(a: Date, b: Date): boolean {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
