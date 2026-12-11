/**
 * Monta o texto das datas de um evento a partir das datas cadastradas, mostrando o dia da semana.
 *
 * Usa as datas do ano mais recente cadastrado (ex.: a planilha de 2027).
 *  - Todas no mesmo dia da semana e horário: uma linha só
 *      "08/03, 14/06, 13/09 e 13/12 - Segunda-feira às 19:30"
 *  - Dias diferentes: uma linha por data
 *      "04/01 - Segunda-feira às 19:30"
 *      "04/07 - Domingo às 19:30"
 */
export interface ResumoDasDatas {
    ano: number,
    linhas: string[],
}

const dois = (n: number) => String(n).padStart(2, '0');
const diaMes = (d: Date) => `${dois(d.getDate())}/${dois(d.getMonth() + 1)}`;
const hora = (d: Date) => `${dois(d.getHours())}:${dois(d.getMinutes())}`;
const diaDaSemana = (d: Date) => {
    const nome = d.toLocaleDateString('pt-BR', { weekday: 'long' });
    return nome.charAt(0).toUpperCase() + nome.slice(1);
};

function juntar(itens: string[]): string {
    return itens.length > 1 ? `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}` : itens[0];
}

export function resumirDatas(diasDeEvento: string[]): ResumoDasDatas | undefined {
    if (!diasDeEvento.length) return undefined;

    const datas = diasDeEvento.map(d => new Date(d)).sort((a, b) => a.getTime() - b.getTime());
    const ano = datas[datas.length - 1].getFullYear();
    const doAno = datas.filter(d => d.getFullYear() === ano);

    const mesmoDiaEHora = doAno.every(d => d.getDay() === doAno[0].getDay() && hora(d) === hora(doAno[0]));
    const linhas = mesmoDiaEHora
        ? [`${juntar(doAno.map(diaMes))} - ${diaDaSemana(doAno[0])} às ${hora(doAno[0])}`]
        : doAno.map(d => `${diaMes(d)} - ${diaDaSemana(d)} às ${hora(d)}`);

    return { ano, linhas };
}
