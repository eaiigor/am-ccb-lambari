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

/** iPhone ou iPad (o iPad novo se apresenta como Mac, mas tem tela de toque) */
export function ehAppleMovel(): boolean {
    return /iPhone|iPad|iPod/.test(navigator.userAgent)
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/** Link da Agenda do Google com o evento já preenchido: a pessoa só toca em "Salvar" */
export function linkGoogleAgenda(evento: EventosData, data: Date, link: string): string {
    const fim = new Date(data.getTime() + DURACAO_HORAS * 3600_000);
    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: tituloDoEvento(evento),
        dates: `${icsData(data)}/${icsData(fim)}`,
        ctz: 'America/Sao_Paulo',
        location: evento.endereco,
        details: `${evento.cidade}\n${link}`,
    });
    return 'https://calendar.google.com/calendar/render?' + params.toString();
}

/**
 * Adiciona o evento na agenda do celular sem baixar arquivo:
 *  - iPhone: abre a tela "Adicionar ao Calendário" do próprio aparelho
 *  - Android e computador: abre a Agenda do Google já preenchida
 */
export function adicionarNaAgenda(evento: EventosData, data: Date, link: string): void {
    if (ehAppleMovel()) {
        window.location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(gerarIcs(evento, data, link));
    } else {
        window.open(linkGoogleAgenda(evento, data, link), '_blank', 'noopener');
    }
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
