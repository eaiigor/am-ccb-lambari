import { EventosData } from '../interfaces/eventosData.model';

export const eventsData: EventosData[] = [
    {
    id: 1,
        nome: "Ensaio Local",
        localidade: "Alto da Boa Vista",
        encarregadoLocal: "Eliseu Teixeira",
        contatoLocal: "(35) 9 8816-1280",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/alto-do-boa-vista.jpg",
        diasDeEvento: [
            "2025-11-10T19:30:00",
            "2026-02-09T19:30:00",
            "2026-05-11T19:30:00",
            "2026-08-10T19:30:00",
            "2026-11-09T19:30:00"
        ],
        diasEmFrase: "2º segunda-feira de nov/fev/mai/ago às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3700.1291709803677!2d-45.347114!3d-21.968005!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb1908644727fb%3A0x6ce3b1f9ec0b57c2!2sR.%20Joaquim%20da%20Costa%20Cruz%2C%20100%20-%20Lambari%2C%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712786253125!5m2!1spt-BR!2sus",
        endereco: "R. Joaquim da Costa Cruz, 100 - Lambari",
        tipoEvento: 1
    },
    // {
    //     id: 2,
    //     nome: "Ensaio Local",
    //     localidade: "Barrocada",
    //     encarregadoLocal: "UILTON LEMES",
    //     contatoLocal: "(35) 9 92002-4362",
    //     encarregadoRegional: "Rodrigo Lemes",
    //     imgIgreja:"assets/igrejas/barrocada.jpg",
    //     diasDeEvento: [
    //         "2025-06-20T19:30:00",
    //         "2025-10-17T19:30:00"
    //     ],
    //     diasEmFrase: "Dias de ensaio: 3° sexta-feira dos meses Jun/Out as 19:30",
    //     cidade: "Jesuânia",
    //     iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3700.260161405439!2d-45.25649!3d-21.962976!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb237fcf9db2a1%3A0xa4cd485ff7704b59!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Barrocada!5e0!3m2!1spt-BR!2sus!4v1712847944970!5m2!1spt-BR!2sus",
    //     endereco: "Barrocada, Jesuânia - MG, 37485-000, Brasil",
    //     tipoEvento: 1
    // },
    {
        id: 3,
        nome: "Ensaio Local",
        localidade: "Campo Belo",
        encarregadoLocal: "Thiago Framil Lobo Borges",
        contatoLocal: "(35) 9 9871-4014",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/campo-belo.jpg",
        diasDeEvento: [
            "2025-12-08T19:30:00",
            "2026-03-09T19:30:00",
            "2026-06-08T19:30:00",
            "2026-09-14T19:30:00",
            "2026-12-14T19:30:00"
        ],
        diasEmFrase: "2º segunda-feira de dez/mar/jun/set às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.9046315481287!2d-45.341782!3d-21.976623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19ae098256d1%3A0x6a82a0cac42f453b!2sAv.%20drJos%C3%A9%20Nicolau%20mileo%2C%202001%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848087534!5m2!1spt-BR!2sus",
        endereco: "Av. dr José Nicolau mileo, 2001, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
    id: 4,
        nome: "Ensaio Local",
        localidade: "Central de Jesuânia",
        encarregadoLocal: "UILTON LEMES",
        contatoLocal: "(35) 9 92002-4362",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/central-jesuania.jpg",
        diasDeEvento: [
            "2026-01-05T19:30:00",
            "2026-08-03T19:30:00"
        ],
        diasEmFrase: "1º segunda-feira de jan/ago às 19:30",
        cidade: "Jesuânia",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2213.7957894666433!2d-45.29208127868539!3d-21.99876923609462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb3d5a6273a30b%3A0x5f1c1516b73c4011!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Jesu%C3%A2nia%20(Central)!5e0!3m2!1spt-BR!2sus!4v1712848218416!5m2!1spt-BR!2sus",
        endereco: "R. Sebastião Brandão dos Réis, 371-431, Jesuânia - MG, 37485-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 5,
        nome: "Ensaio Local",
        localidade: "Bosque do Lago - Central",
        encarregadoLocal: "Jack Anderson Oliveira Lima",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/central-lambari.jpg",
        diasDeEvento: [
            "2025-10-20T19:30:00",
            "2026-01-19T19:30:00",
            "2026-04-20T19:30:00",
            "2026-07-20T19:30:00",
            "2026-10-19T19:30:00"
        ],
        diasEmFrase: "3º segunda-feira de out/jan/abr/jul às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.7132197480837!2d-45.340406!3d-21.983967!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19b5a2de4b15%3A0xee221907c3ef6766!2sAv.%20Get%C3%BAlio%20Vargas%2C%201083%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848662969!5m2!1spt-BR!2sus",
        endereco: "Av. Getúlio Vargas, 1083, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 6,
        nome: "Ensaio Local",
        localidade: "Central Olímpio de Noronha",
        encarregadoLocal: "Edmilson Pereira",
        contatoLocal: "(35) 9 9242-0678",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/olimpo.jpg",
        diasDeEvento: [
            "2025-12-22T19:30:00",
            "2026-03-23T19:30:00",
            "2026-06-22T19:30:00",
            "2026-09-28T19:30:00",
            "2026-12-28T19:30:00"
        ],
        diasEmFrase: "4º segunda-feira de dez/mar/jun/set às 19:30",
        cidade: "Olímpo de Noronha",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d696.9596691485042!2d-45.26142567865075!3d-22.068277756400068!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb3e8a72ca1b8d%3A0x8f3a87f2a08a1734!2sR.%20Pres.%20Get%C3%A9lio%20Vargas%2C%20222%2C%20Ol%C3%ADmpio%20Noronha%20-%20MG%2C%2037488-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712849332941!5m2!1spt-BR!2sus",
        endereco: "R. Pres. Getúlio Vargas, 222, Olímpio Noronha - MG, 37488-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 7,
        nome: "Ensaio Local",
        localidade: "Corte de Pedra",
        encarregadoLocal: "Vicente dos Reis Silva",
        contatoLocal: "(35) 9 9138-3801",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/corte-de-pedra.jpg",
        diasDeEvento: [
            "2025-12-15T19:30:00",
            "2026-03-16T19:30:00",
            "2026-06-15T19:30:00",
            "2026-09-21T19:30:00",
            "2026-12-21T19:30:00"
        ],
        diasEmFrase: "3º segunda-feira de dez/mar/jun/set às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1024.9113650737918!2d-45.33831622906495!3d-21.990100336522882!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19cb605b527b%3A0x694d5d62f9628aae!2sR.%20Jo%C3%A3o%20Francisco%20Assis%2C%20295%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712849484474!5m2!1spt-BR!2sus",
        endereco: "R. João Francisco Assis, 295, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 8,
        nome: "Ensaio Local",
        localidade: "Nova Baden",
        encarregadoLocal: "Cristian Breno da Silva Mota",
        contatoLocal: "(35) 9 9727-2832",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/nova-baden.jpg",
        diasDeEvento: [
            "2025-12-29T19:30:00",
            "2026-03-30T19:30:00",
            "2026-06-29T19:30:00",
            "2026-08-31T19:30:00",
            "2026-11-30T19:30:00"
        ],
        diasEmFrase: "5º segunda-feira de dez/mar/jun/ago/nov às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3700.549361264562!2d-45.3246432687184!3d-21.95186912672837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb18ede7b7e4dd%3A0xb91cb9ca76566e3f!2sAv.%20Ant%C3%B4nio%20Bas%C3%ADlio%20De%20Carvalho%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712856621519!5m2!1spt-BR!2sus",
        endereco: "Av. Antônio Basílio De Carvalho - Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 9,
        nome: "Ensaio Local",
        localidade: "Recanto da Serra",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/recanto-da-serra.jpg",
        diasDeEvento: [
            "2025-10-06T19:30:00",
            "2026-02-02T19:30:00",
            "2026-05-04T19:30:00",
            "2026-10-05T19:30:00"
        ],
        diasEmFrase: "1º segunda-feira de out/fev/mai às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3700.268912185662!2d-45.335393!3d-21.96264!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb18fe43905a67%3A0x76f5ef69330ca6b1!2sR.%20Jorge%20Amado%2C%2045%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712857341263!5m2!1spt-BR!2sus",
        endereco: "R. Jorge Amado, 45, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 10,
        nome: "Ensaio Local",
        localidade: "São Geraldo",
        encarregadoLocal: "UILTON LEMES",
        contatoLocal: "(35) 9 92002-4362",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/sao-geraldo.jpg",
        diasDeEvento: [
            "2025-11-03T19:30:00",
            "2026-06-01T19:30:00",
            "2026-11-02T19:30:00"
        ],
        diasEmFrase: "1º segunda-feira de nov/jun às 19:30",
        cidade: "Jesuânia",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d813.3840399860723!2d-45.28546290926174!3d-22.00555609427466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb3d9639de6e7d%3A0x6133e1cd52443426!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20S%C3%A3o%20Geraldo!5e0!3m2!1spt-BR!2sus!4v1712857540080!5m2!1spt-BR!2sus",
        endereco: "R. José Augusto Ribeiro, 1220, Jesuânia - MG, 37485-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 11,
        nome: "Ensaio Local",
        localidade: "Serrote",
        encarregadoLocal: "Lauro Junior da Silva",
        contatoLocal: "(35) 9 9717-7224",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/serrote.jpg",
        diasDeEvento: [
            "2025-10-05T19:30:00",
            "2026-01-26T19:30:00",
            "2026-04-27T19:30:00",
            "2026-07-27T19:30:00",
            "2026-10-26T19:30:00"
        ],
        diasEmFrase: "4º segunda-feira de out/jan/abr/jul às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6557.392868818468!2d-45.324857459665466!3d-21.974956330420838!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19b975c0334b%3A0xb06bcd67c8bb0958!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Serrote!5e0!3m2!1spt-BR!2sus!4v1712857992956!5m2!1spt-BR!2sus",
        endereco: "Serrote - Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 12,
        nome: "Ensaio Local",
        localidade: "Sítio Piripal",
        encarregadoLocal: "Wagner Luiz Eugenio",
        contatoLocal: "(35) 9 9857-5170",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/piripal.jpg",
        diasDeEvento: [
            "2025-09-29T19:30:00",
            "2025-12-01T19:30:00",
            "2026-04-06T19:30:00",
            "2026-07-06T19:30:00",
            "2026-12-07T19:30:00"
        ],
        diasEmFrase: "1º segunda-feira de dez/abr/jul às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3698.8980031426213!2d-45.350387988018106!3d-22.01521877980879!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb177f78780895%3A0xbef246b4a76aafeb!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Piripal!5e0!3m2!1spt-BR!2sbr!4v1712858731762!5m2!1spt-BR!2sbr",
        endereco: "Piripal, Lambari - MG, 37480-000",
        tipoEvento: 1
    },
    {
        id: 13,
        nome: "Ensaio Local",
        localidade: "Sítio Três Barras",
        encarregadoLocal: "Romildo Francisco",
        contatoLocal: "(35) 9 9952-1936",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/tres-barras.jpg",
        diasDeEvento: [
            "2026-02-08T16:00:00",
            "2026-06-14T16:00:00",
            "2026-10-11T16:00:00"
        ],
        diasEmFrase: "2° domingo de fev/jun/out às 16:00",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3698.946494195825!2d-45.404042575872026!3d-22.013361027893286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb1b5ce7ec8763%3A0xd55304c6315e5d8b!2zQ29uZ3JlZ2HDp8OjbyBDcmlzdMOjIG5vIEJyYXNpbCAtIFPDrXRpbyBUcsOqcyBCYXJyYXM!5e0!3m2!1spt-BR!2sus!4v1712859364480!5m2!1spt-BR!2sus",
        endereco: "Três Barras - Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 14,
        nome: "Ensaio Local",
        localidade: "Sobralada",
        encarregadoLocal: "Laércio Carlos da Silva",
        contatoLocal: "(35) 9 9729-9350",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/sobralada.jpg",
        diasDeEvento: [
            "2025-11-24T19:30:00",
            "2026-02-23T19:30:00",
            "2026-05-25T19:30:00",
            "2026-08-24T19:30:00",
            "2026-11-23T19:30:00"
        ],
        diasEmFrase: "4º segunda-feira de nov/fev/mai/ago às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3698.951147090522!2d-45.49724573711728!3d-22.01318276193826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb05bb851b03a1%3A0xb79ab3e59b29be7a!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Sobralada!5e0!3m2!1spt-BR!2sus!4v1712859479041!5m2!1spt-BR!2sus",
        endereco: "Sobralada - Heliodora - MG, 37484-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 15,
        nome: "Ensaio Local",
        localidade: "Vale do Sol",
        encarregadoLocal: "Paulo Ribeiro Mello",
        contatoLocal: "(35) 9 8442-7620",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/vale-do-sol.jpg",
        diasDeEvento: [
            "2025-10-13T19:30:00",
            "2026-01-12T19:30:00",
            "2026-04-13T19:30:00",
            "2026-07-13T19:30:00",
            "2026-10-12T19:30:00"
        ],
        diasEmFrase: "2º segunda-feira de out/jan/abr/jul às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1712.6900741715629!2d-45.35368301084618!3d-21.98772209911477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19bed6efccff%3A0xdea7e86eba2e5d68!2sCongregac%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Vale%20do%20Sol!5e0!3m2!1spt-BR!2sus!4v1712859560052!5m2!1spt-BR!2sus",
        endereco: "R. Cecília Meireles, 370, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 16,
        nome: "Ensaio Local",
        localidade: "Vista Verde II",
        encarregadoLocal: "Josias Teixeira Alves",
        contatoLocal: "(35) 9 8827-4191",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/vista-verde-ii.jpg",
        diasDeEvento: [
            "2025-11-17T19:30:00",
            "2026-02-16T19:30:00",
            "2026-05-18T19:30:00",
            "2026-08-17T19:30:00",
            "2026-11-16T19:30:00"
        ],
        diasEmFrase: "3º segunda-feira de nov/fev/mai/ago às 19:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3700.2942137296723!2d-45.361517588019375!3d-21.961668479847887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19ffa5d146e7%3A0xb5927ae8a917be8f!2sCongrega%C3%A7%C3%A3o%20Crist%C3%A3%20no%20Brasil%20-%20Vista%20Verde%20II!5e0!3m2!1spt-BR!2sus!4v1712859609697!5m2!1spt-BR!2sus",
        endereco: "R. Dez, 19, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 1
    },
    {
        id: 17,
        nome: "Ensaio Regional",
        localidade: "Bosque do Lago - Central",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/central-lambari.jpg",
        diasDeEvento: [
            "2026-05-24T09:30:00",
            "2026-11-22T09:30:00"
        ],
        diasEmFrase: "4º domingo de mai/nov às 09:30",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.7132197480837!2d-45.340406!3d-21.983967!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19b5a2de4b15%3A0xee221907c3ef6766!2sAv.%20Get%C3%BAlio%20Vargas%2C%201083%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848662969!5m2!1spt-BR!2sus",
        endereco: "Av. Getúlio Vargas, 1083, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 2
    },
    {
        id: 18,
        nome: "Modelo 5",
        localidade: "Bosque do Lago - Central",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/central-lambari.jpg",
        diasDeEvento: [
            "2026-04-20T19:30:00"
        ],
        diasEmFrase: "Datas: 20/04/2026 às 19:30",
        descricao: "Reunião para todo o setor Lambari, envolvendo toda a parte musical (candidatos, instrutores, encarregados, secretários, assessores, etc).",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.7132197480837!2d-45.340406!3d-21.983967!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19b5a2de4b15%3A0xee221907c3ef6766!2sAv.%20Get%C3%BAlio%20Vargas%2C%201083%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848662969!5m2!1spt-BR!2sus",
        endereco: "Av. Getúlio Vargas, 1083, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 2
    },
    {
        id: 19,
        nome: "Modelo 4",
        localidade: "Campo Belo",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja:"assets/igrejas/campo-belo.jpg",
        diasDeEvento: [
        ],
        diasEmFrase: "",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.9046315481287!2d-45.341782!3d-21.976623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19ae098256d1%3A0x6a82a0cac42f453b!2sAv.%20drJos%C3%A9%20Nicolau%20mileo%2C%202001%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848087534!5m2!1spt-BR!2sus",
        endereco: "Av. dr José Nicolau mileo, 2001, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 2
    },
    {
        id: 20,
        nome: "Rodízio de Organistas Setor Lambari",
        localidade: "Campo Belo",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja: "assets/igrejas/campo-belo.jpg",
        diasDeEvento: [
            "2026-06-07T14:00:00",
            "2026-12-06T14:00:00"
        ],
        diasEmFrase: "1º domingo de jun/dez às 14:00",
        descricao: "Reunião com todas as organistas para tratar dos assuntos do rodízio, no bairro Campo Belo.",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.9046315481287!2d-45.341782!3d-21.976623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19ae098256d1%3A0x6a82a0cac42f453b!2sAv.%20drJos%C3%A9%20Nicolau%20mileo%2C%202001%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848087534!5m2!1spt-BR!2sus",
        endereco: "Av. dr José Nicolau mileo, 2001, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 2
    },
    {
        id: 21,
        nome: "Ensaio de Candidatos",
        localidade: "Campo Belo",
        contatoLocal: "(35) 9 9142-4590",
        encarregadoRegional: "Rodrigo Lemes",
        imgIgreja: "assets/igrejas/campo-belo.jpg",
        diasDeEvento: [
        ],
        diasEmFrase: "",
        cidade: "Lambari",
        iframeMaps: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3699.9046315481287!2d-45.341782!3d-21.976623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cb19ae098256d1%3A0x6a82a0cac42f453b!2sAv.%20drJos%C3%A9%20Nicolau%20mileo%2C%202001%2C%20Lambari%20-%20MG%2C%2037480-000%2C%20Brasil!5e0!3m2!1spt-BR!2sus!4v1712848087534!5m2!1spt-BR!2sus",
        endereco: "Av. dr José Nicolau mileo, 2001, Lambari - MG, 37480-000, Brasil",
        tipoEvento: 2
    }
]