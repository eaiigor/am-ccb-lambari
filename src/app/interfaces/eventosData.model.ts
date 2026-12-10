export interface EventosData {
    id: number,
    nome: string,
    localidade: string,
    encarregadoLocal?: string,
    contatoLocal: string,
    encarregadoRegional: string,
    imgIgreja: string,
    /** Datas no formato "2026-04-20T19:30:00" */
    diasDeEvento: string[],
    /** Ex.: "2º segunda-feira de nov/fev/mai/ago às 19:30" */
    diasEmFrase: string,
    /** Texto explicativo (usado na página de Reuniões) */
    descricao?: string,
    cidade: string,
    iframeMaps: string,
    endereco: string,
    tipoEvento: number
}
