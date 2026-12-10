import { EventosData } from '../interfaces/eventosData.model';

const DURACAO_HORAS = 2;
const LEMBRETE = '-PT2H'; // avisa 2 horas antes

const dois = (n: number) => String(n).padStart(2, '0');

/** Data local "flutuante" (sem fuso): o celular usa o horário local */
const icsData = (d: Date) =>
    `${d.getFullYear()}${dois(d.getMonth() + 1)}${dois(d.getDate())}T${dois(d.getHours())}${dois(d.getMinutes())}00`;

const icsTexto = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

export function tituloDoEvento(evento: EventosData): string {
    return `${evento.nome} – ${evento.localidade}`;
}

/** Arquivo .ics com um evento: abre no app de agenda do celular/computador */
export function gerarIcs(evento: EventosData, data: Date, link: string): string {
    const fim = new Date(data.getTime() + DURACAO_HORAS * 3600_000);
    const agora = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    return [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Agenda Musical Lambari//PT-BR',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        `UID:${evento.id}-${icsData(data)}@am-ccb-lambari`,
        `DTSTAMP:${agora}`,
        `DTSTART:${icsData(data)}`,
        `DTEND:${icsData(fim)}`,
        `SUMMARY:${icsTexto(tituloDoEvento(evento))}`,
        `LOCATION:${icsTexto(evento.endereco)}`,
        `DESCRIPTION:${icsTexto(`${evento.cidade}\n${link}`)}`,
        `URL:${link}`,
        'BEGIN:VALARM',
        `TRIGGER:${LEMBRETE}`,
        'ACTION:DISPLAY',
        `DESCRIPTION:${icsTexto(tituloDoEvento(evento))}`,
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR',
    ].join('\r\n');
}

export function baixarIcs(conteudo: string, nomeArquivo: string): void {
    const url = URL.createObjectURL(new Blob([conteudo], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = nomeArquivo;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** "segunda, 14 de dezembro às 19:30" */
export function dataPorExtenso(data: Date): string {
    // mostra o ano só quando não é o ano atual
    const comAno = data.getFullYear() !== new Date().getFullYear();
    const dia = data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: comAno ? 'numeric' : undefined })
        .replace('-feira', '');
    return `${dia} às ${dois(data.getHours())}:${dois(data.getMinutes())}`;
}

/** Link do WhatsApp com a mensagem pronta para escolher o contato ou grupo */
export function linkWhatsApp(evento: EventosData, proximaData: Date | undefined, link: string): string {
    const quando = proximaData ? dataPorExtenso(proximaData) : evento.diasEmFrase;
    const mensagem = [
        `*${tituloDoEvento(evento)}*`,
        quando.charAt(0).toUpperCase() + quando.slice(1),
        evento.endereco,
        '',
        link,
    ].join('\n');
    return 'https://wa.me/?text=' + encodeURIComponent(mensagem);
}

export function nomeDoArquivo(evento: EventosData): string {
    const base = tituloDoEvento(evento).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return base.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.ics';
}
