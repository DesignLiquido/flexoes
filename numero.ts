import {
    palavrasAoParaAes,
    palavrasAoParaAos,
    palavrasTerminadasEmEsOxitona,
    palavrasTerminadasEmI,
    preposicoesCompostas,
} from './dicionarios';
import {
    ehInvariavel,
    obterPluralIrregular,
    obterSingularIrregular,
} from './registro';

const vogais = ['a', 'e', 'i', 'o', 'u'];
const vogaisAcentuadas = ['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú', 'ü'];
const todasAsVogais = vogais.concat(vogaisAcentuadas);
const regexAcentoAgudoOuCircunflexo = /[áéíóúâêô]/i;

function preservarCaixa(original: string, resultado: string): string {
    if (!original || !resultado) {
        return resultado;
    }

    const todaMaiuscula =
        original === original.toLocaleUpperCase('pt') &&
        original !== original.toLocaleLowerCase('pt');

    if (todaMaiuscula) {
        return resultado.toLocaleUpperCase('pt');
    }

    const primeiraMaiuscula =
        original[0] === original[0].toLocaleUpperCase('pt') &&
        original[0] !== original[0].toLocaleLowerCase('pt');

    if (primeiraMaiuscula) {
        return resultado[0].toLocaleUpperCase('pt') + resultado.slice(1);
    }

    return resultado;
}

function transformarCompostaComPreposicao(
    palavra: string,
    transformador: (parte: string) => string
): string | undefined {
    const separadorMatch = palavra.match(/([_\-\s])/);
    if (!separadorMatch) {
        return undefined;
    }

    const separador = separadorMatch[1];
    const partes = palavra.split(separador);
    if (partes.length < 3) {
        return undefined;
    }

    const indicePreposicao = partes.findIndex(
        (parte, indice) =>
            indice > 0 && preposicoesCompostas.includes(parte.toLocaleLowerCase('pt'))
    );

    if (indicePreposicao <= 0) {
        return undefined;
    }

    const novasPartes = [...partes];
    novasPartes[indicePreposicao - 1] = transformador(partes[indicePreposicao - 1]);
    return novasPartes.join(separador);
}

function pluralizarPalavraSimples(palavraMinuscula: string): string {
    const irregular = obterPluralIrregular(palavraMinuscula);
    if (irregular) {
        return irregular;
    }

    if (ehInvariavel(palavraMinuscula)) {
        return palavraMinuscula;
    }

    // O plural de palavras terminadas em 'x' é a própria palavra.
    if (palavraMinuscula.endsWith('x')) {
        return palavraMinuscula;
    }

    const comprimento = palavraMinuscula.length;

    // Palavras terminadas em '-ão'
    if (palavraMinuscula.endsWith('ão')) {
        if (palavrasAoParaAos.includes(palavraMinuscula)) {
            return palavraMinuscula + 's';
        }

        if (palavrasAoParaAes.includes(palavraMinuscula)) {
            return palavraMinuscula.substring(0, comprimento - 2) + 'ães';
        }

        return palavraMinuscula.substring(0, comprimento - 2) + 'ões';
    }

    // Palavras terminadas em '-s'
    if (palavraMinuscula.endsWith('s')) {
        const final2 = palavraMinuscula.substring(comprimento - 2);
        if (final2 === 'ês') {
            return palavraMinuscula.substring(0, comprimento - 2) + 'eses';
        }
        if (final2 === 'ás') {
            return palavraMinuscula.substring(0, comprimento - 2) + 'ases';
        }
        if (final2 === 'ós') {
            return palavraMinuscula.substring(0, comprimento - 2) + 'oses';
        }
        if (final2 === 'ús') {
            return palavraMinuscula.substring(0, comprimento - 2) + 'uses';
        }
        if (final2 === 'ís') {
            return palavraMinuscula + 'es';
        }

        // Paroxítonas e proparoxítonas terminadas em 's' são invariáveis (ex.: lápis, ônus, bíceps)
        if (regexAcentoAgudoOuCircunflexo.test(palavraMinuscula)) {
            return palavraMinuscula;
        }

        return palavraMinuscula;
    }

    // Palavras terminadas em '-l'
    if (palavraMinuscula.endsWith('l') && comprimento >= 2) {
        const radical = palavraMinuscula.substring(0, comprimento - 2);
        const terminacao = palavraMinuscula.substring(comprimento - 2);
        const temAcentoNoRadical = regexAcentoAgudoOuCircunflexo.test(radical);

        switch (terminacao) {
            case 'al':
                return palavraMinuscula.substring(0, comprimento - 1) + 'is';
            case 'el':
                return radical + (temAcentoNoRadical ? 'eis' : 'éis');
            case 'il':
                return temAcentoNoRadical
                    ? radical + 'eis'
                    : palavraMinuscula.substring(0, comprimento - 1) + 's';
            case 'ol':
                return radical + (temAcentoNoRadical ? 'ois' : 'óis');
            case 'ul':
                return radical + 'uis';
        }
    }

    if (palavraMinuscula.endsWith('m')) {
        return palavraMinuscula.substring(0, comprimento - 1) + 'ns';
    }

    if (palavraMinuscula.endsWith('r') || palavraMinuscula.endsWith('z')) {
        return palavraMinuscula + 'es';
    }

    return palavraMinuscula + 's';
}

function singularizarPalavraSimples(palavraMinuscula: string): string {
    const irregular = obterSingularIrregular(palavraMinuscula);
    if (irregular) {
        return irregular;
    }

    if (ehInvariavel(palavraMinuscula)) {
        return palavraMinuscula;
    }

    if (palavraMinuscula.endsWith('x')) {
        return palavraMinuscula;
    }

    const comprimento = palavraMinuscula.length;

    // Palavras terminadas em '-ões', '-ães', '-ãos' -> '-ão'
    if (
        palavraMinuscula.endsWith('ões') ||
        palavraMinuscula.endsWith('ães') ||
        palavraMinuscula.endsWith('ãos')
    ) {
        return palavraMinuscula.substring(0, comprimento - 3) + 'ão';
    }

    // Palavras terminadas em '-ns' -> '-m'
    if (palavraMinuscula.endsWith('ns')) {
        return palavraMinuscula.substring(0, comprimento - 2) + 'm';
    }

    // Palavras terminadas em '-ais' -> '-al'
    if (palavraMinuscula.endsWith('ais') && comprimento > 3) {
        return palavraMinuscula.substring(0, comprimento - 2) + 'l';
    }

    // Palavras terminadas em '-éis' -> '-el'
    if (palavraMinuscula.endsWith('éis') && comprimento > 3) {
        return palavraMinuscula.substring(0, comprimento - 3) + 'el';
    }

    // Palavras paroxítonas terminadas em '-eis' -> '-el' (ex.: móveis -> móvel, variáveis -> variável)
    if (
        palavraMinuscula.endsWith('eis') &&
        comprimento > 3 &&
        regexAcentoAgudoOuCircunflexo.test(palavraMinuscula.substring(0, comprimento - 3))
    ) {
        return palavraMinuscula.substring(0, comprimento - 3) + 'el';
    }

    // Palavras terminadas em '-óis' -> '-ol'
    if (palavraMinuscula.endsWith('óis') && comprimento > 3) {
        return palavraMinuscula.substring(0, comprimento - 3) + 'ol';
    }

    // Palavras terminadas em '-uis' -> '-ul'
    if (palavraMinuscula.endsWith('uis') && comprimento > 3) {
        return palavraMinuscula.substring(0, comprimento - 3) + 'ul';
    }

    // Palavras terminadas em '-is' (ex.: fuzis -> fuzil, canis -> canil, perfis -> perfil)
    if (palavraMinuscula.endsWith('is') && comprimento > 2) {
        const semS = palavraMinuscula.substring(0, comprimento - 1);
        if (palavrasTerminadasEmI.includes(semS)) {
            return semS;
        }

        const antesDeIs = palavraMinuscula[comprimento - 3];
        if (!todasAsVogais.includes(antesDeIs)) {
            return semS + 'l';
        }
    }

    // Palavras oxítonas terminadas em '-eses' -> '-ês' (ex.: portugueses -> português)
    if (palavraMinuscula.endsWith('eses') && comprimento > 4) {
        const candidatoEs = palavraMinuscula.substring(0, comprimento - 4) + 'ês';
        if (palavrasTerminadasEmEsOxitona.includes(candidatoEs)) {
            return candidatoEs;
        }
    }

    // Palavras terminadas em '-res' ou '-zes'
    if (palavraMinuscula.endsWith('zes') && comprimento > 3) {
        return palavraMinuscula.substring(0, comprimento - 2);
    }

    if (palavraMinuscula.endsWith('res') && comprimento > 3) {
        const antesDeRes = palavraMinuscula[comprimento - 4];
        // Consoante + 'res' indica singular em '-re' (ex.: mestres -> mestre, padres -> padre)
        if (antesDeRes && !todasAsVogais.includes(antesDeRes)) {
            return palavraMinuscula.substring(0, comprimento - 1);
        }
        return palavraMinuscula.substring(0, comprimento - 2);
    }

    if (palavraMinuscula.endsWith('s') && comprimento > 1) {
        return palavraMinuscula.substring(0, comprimento - 1);
    }

    return palavraMinuscula;
}

/**
 * Dada uma palavra, devolve sua versão no plural preservando a caixa original.
 * Suporta substantivos compostos ligados por preposição (ex.: "item_de_pedido" -> "itens_de_pedido").
 * @param palavra A palavra em português.
 * @returns {string} A palavra no plural.
 */
export function pluralizar(palavra: string): string {
    if (!palavra) {
        return palavra;
    }

    const composta = transformarCompostaComPreposicao(palavra, pluralizar);
    if (composta !== undefined) {
        return composta;
    }

    const palavraMinuscula = palavra.toLocaleLowerCase('pt');
    const resultado = pluralizarPalavraSimples(palavraMinuscula);
    return preservarCaixa(palavra, resultado);
}

/**
 * Dada uma palavra no plural, devolve sua versão no singular preservando a caixa original.
 * Suporta substantivos compostos ligados por preposição (ex.: "itens_de_pedido" -> "item_de_pedido").
 * @param palavra A palavra em português.
 * @returns {string} A palavra no singular.
 */
export function singularizar(palavra: string): string {
    if (!palavra) {
        return palavra;
    }

    const composta = transformarCompostaComPreposicao(palavra, singularizar);
    if (composta !== undefined) {
        return composta;
    }

    const palavraMinuscula = palavra.toLocaleLowerCase('pt');
    const resultado = singularizarPalavraSimples(palavraMinuscula);
    return preservarCaixa(palavra, resultado);
}

/**
 * Dada uma palavra, localiza todos os seus ditongos.
 * Um ditongo é uma combinação de duas vogais adjacentes.
 * @param palavra A palavra em português.
 */
export function ditongos(palavra: string): string[] {
    const encontrados: string[] = [];
    let acumulador = '';
    for (const caracter of palavra.toLocaleLowerCase('pt')) {
        if (!todasAsVogais.includes(caracter)) {
            acumulador = '';
            continue;
        }

        acumulador += caracter;
        if (acumulador.length > 1) {
            encontrados.push(acumulador);
            acumulador = '';
        }
    }

    return encontrados;
}
