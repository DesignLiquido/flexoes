import { Genero, preposicoesEArtigos } from './dicionarios';
import { pluralizar, singularizar } from './numero';
import { obterGeneroRegistrado, obterSigla } from './registro';
import { dividirPalavras } from './transformacoes';

export interface OpcoesHumanizar {
    /**
     * Quando verdadeiro, coloca a primeira letra da frase em maiúscula.
     * Padrão: true.
     */
    capitalizar?: boolean;
}

const sufixosFemininos = [
    'ção',
    'são',
    'ssão',
    'dade',
    'tade',
    'gem',
    'ice',
    'eza',
    'ância',
    'ência',
    'tude',
];

const sufixosMasculinos = [
    'ema',
    'oma',
    'ama',
    'ismo',
    'mento',
    'ário',
    'ório',
    'dor',
    'tor',
];

function capitalizar(texto: string): string {
    if (!texto) {
        return texto;
    }

    return texto[0].toLocaleUpperCase('pt') + texto.slice(1);
}

/**
 * Converte um identificador (snake_case, camelCase, kebab-case, chave estrangeira)
 * em um rótulo legível para humanos.
 * - "data_nascimento" -> "Data nascimento"
 * - "usuario_id" -> "Usuario"
 * - "id_usuario" -> "Usuario"
 * - "cpf_usuario" -> "CPF usuario"
 */
export function humanizar(texto: string, opcoes: OpcoesHumanizar = {}): string {
    if (!texto) {
        return texto;
    }

    const { capitalizar: deveCapitalizar = true } = opcoes;
    let palavras = dividirPalavras(texto);
    if (palavras.length === 0) {
        return '';
    }

    // Remove sufixo "_id" ou prefixo "id_" de chaves estrangeiras
    if (palavras.length > 1 && palavras[palavras.length - 1].toLocaleLowerCase('pt') === 'id') {
        palavras = palavras.slice(0, -1);
    } else if (palavras.length > 1 && palavras[0].toLocaleLowerCase('pt') === 'id') {
        palavras = palavras.slice(1);
    }

    const formatadas = palavras.map((palavra, indice) => {
        const minuscula = palavra.toLocaleLowerCase('pt');
        const sigla = obterSigla(minuscula);
        if (sigla) {
            return sigla;
        }

        if (indice === 0 && deveCapitalizar) {
            return capitalizar(minuscula);
        }

        return minuscula;
    });

    return formatadas.join(' ');
}

/**
 * Formata um texto em estilo de título respeitando as regras do português:
 * mantém preposições e artigos em minúsculas (exceto na primeira palavra)
 * e preserva siglas registradas.
 * - "relatorio_de_vendas_do_mes" -> "Relatorio de Vendas do Mes"
 * - "relatório de vendas do mês" -> "Relatório de Vendas do Mês"
 * - "cadastro_de_cpf_e_cnpj" -> "Cadastro de CPF e CNPJ"
 */
export function titularizar(texto: string): string {
    if (!texto) {
        return texto;
    }

    const palavras = dividirPalavras(texto);
    return palavras
        .map((palavra, indice) => {
            const minuscula = palavra.toLocaleLowerCase('pt');
            const sigla = obterSigla(minuscula);
            if (sigla) {
                return sigla;
            }

            if (indice > 0 && preposicoesEArtigos.includes(minuscula)) {
                return minuscula;
            }

            return capitalizar(minuscula);
        })
        .join(' ');
}

/**
 * Combina uma quantidade com a forma singular ou plural adequada da palavra.
 * - quantificar(1, "item") -> "1 item"
 * - quantificar(3, "item") -> "3 itens"
 * - quantificar(0, "item") -> "0 itens"
 * - quantificar(3, "item", false) -> "itens"
 */
export function quantificar(
    quantidade: number,
    palavra: string,
    incluirNumero = true
): string {
    if (!palavra) {
        return incluirNumero ? String(quantidade) : '';
    }

    const forma = Math.abs(quantidade) === 1 ? singularizar(palavra) : pluralizar(palavra);
    return incluirNumero ? `${quantidade} ${forma}` : forma;
}

/**
 * Formata um número como ordinal em português (masculino "º" ou feminino "ª").
 * - ordinalizar(1) -> "1º"
 * - ordinalizar(1, "feminino") -> "1ª"
 */
export function ordinalizar(numero: number, generoGramatical: Genero = 'masculino'): string {
    const indicador = generoGramatical === 'feminino' ? 'ª' : 'º';
    return `${numero}${indicador}`;
}

/**
 * Infere o gênero gramatical ('masculino' ou 'feminino') de um substantivo em português,
 * consultando primeiro o registro de exceções e depois heurísticas de sufixos.
 */
export function genero(palavra: string): Genero {
    if (!palavra) {
        return 'masculino';
    }

    const minuscula = palavra.toLocaleLowerCase('pt').trim();
    const registradoDireto = obterGeneroRegistrado(minuscula);
    if (registradoDireto) {
        return registradoDireto;
    }

    const singular = singularizar(minuscula);
    const registradoSingular = obterGeneroRegistrado(singular);
    if (registradoSingular) {
        return registradoSingular;
    }

    for (const sufixo of sufixosFemininos) {
        if (singular.endsWith(sufixo)) {
            return 'feminino';
        }
    }

    for (const sufixo of sufixosMasculinos) {
        if (singular.endsWith(sufixo)) {
            return 'masculino';
        }
    }

    if (singular.endsWith('a') || singular.endsWith('ã')) {
        return 'feminino';
    }

    return 'masculino';
}

function parecePlural(palavra: string): boolean {
    const minuscula = palavra.toLocaleLowerCase('pt').trim();
    return singularizar(minuscula) !== minuscula;
}

/**
 * Retorna o artigo definido adequado para uma palavra ("o", "a", "os", "as").
 */
export function artigoDefinido(palavra: string, plural?: boolean): string {
    const ehPlural = plural ?? parecePlural(palavra);
    const ehFeminino = genero(palavra) === 'feminino';

    if (ehPlural) {
        return ehFeminino ? 'as' : 'os';
    }

    return ehFeminino ? 'a' : 'o';
}

/**
 * Retorna o artigo indefinido adequado para uma palavra ("um", "uma", "uns", "umas").
 */
export function artigoIndefinido(palavra: string, plural?: boolean): string {
    const ehPlural = plural ?? parecePlural(palavra);
    const ehFeminino = genero(palavra) === 'feminino';

    if (ehPlural) {
        return ehFeminino ? 'umas' : 'uns';
    }

    return ehFeminino ? 'uma' : 'um';
}

/**
 * Antepõe o artigo definido adequado à palavra (ex.: "o usuário", "a categoria", "os itens").
 */
export function comArtigoDefinido(palavra: string, plural?: boolean): string {
    if (!palavra) {
        return palavra;
    }

    return `${artigoDefinido(palavra, plural)} ${palavra}`;
}

/**
 * Antepõe o artigo indefinido adequado à palavra (ex.: "um usuário", "uma categoria").
 */
export function comArtigoIndefinido(palavra: string, plural?: boolean): string {
    if (!palavra) {
        return palavra;
    }

    return `${artigoIndefinido(palavra, plural)} ${palavra}`;
}
