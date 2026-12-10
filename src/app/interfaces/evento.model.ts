export type TipoEvento = 'local' | 'regional' | 'reuniao';

/** Uma ocorrência (data) de um evento cadastrado em events.data.ts */
export interface Evento {
    idIgreja: number,
    nomeEvento: string,
    nomeLocalidade: string,
    cidade: string,
    dataEvento: Date,
    imgIgreja: string,
    tipo: TipoEvento
}
