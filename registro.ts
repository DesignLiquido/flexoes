import {
    Genero,
    generosPadrao,
    irregularesPadrao,
    siglasPadrao,
} from './dicionarios';
import { palavrasInvariaveis } from './palavras-invariaveis';

const irregularesPersonalizados: Map<string, string> = new Map();
const irregularesReversoPersonalizados: Map<string, string> = new Map();
const invariaveisPersonalizadas: Set<string> = new Set();
const siglasPersonalizadas: Map<string, string> = new Map();
const generosPersonalizados: Map<string, Genero> = new Map();

const irregularesReversoPadrao: Map<string, string> = new Map(
    Object.entries(irregularesPadrao).map(([singular, plural]) => [plural, singular])
);

const siglasPadraoMapa: Map<string, string> = new Map(
    siglasPadrao.map((sigla) => [sigla.toLocaleLowerCase('pt'), sigla])
);

/**
 * Registra uma regra irregular personalizada de singular/plural.
 */
export function adicionarIrregular(singular: string, plural: string): void {
    const s = singular.toLocaleLowerCase('pt');
    const p = plural.toLocaleLowerCase('pt');
    irregularesPersonalizados.set(s, p);
    irregularesReversoPersonalizados.set(p, s);
}

/**
 * Registra uma palavra invariável personalizada (mesma forma no singular e no plural).
 */
export function adicionarInvariavel(palavra: string): void {
    invariaveisPersonalizadas.add(palavra.toLocaleLowerCase('pt'));
}

/**
 * Registra uma sigla personalizada (ex.: 'NFSE', 'NFE', 'SKU') para preservação em transformações de caixa.
 */
export function adicionarSigla(sigla: string): void {
    siglasPersonalizadas.set(sigla.toLocaleLowerCase('pt'), sigla);
}

/**
 * Registra o gênero gramatical personalizado de uma palavra.
 */
export function adicionarGenero(palavra: string, genero: Genero): void {
    generosPersonalizados.set(palavra.toLocaleLowerCase('pt'), genero);
}

/**
 * Remove todas as regras personalizadas registradas em tempo de execução.
 */
export function limparRegrasPersonalizadas(): void {
    irregularesPersonalizados.clear();
    irregularesReversoPersonalizados.clear();
    invariaveisPersonalizadas.clear();
    siglasPersonalizadas.clear();
    generosPersonalizados.clear();
}

export function obterPluralIrregular(palavraMinuscula: string): string | undefined {
    return irregularesPersonalizados.get(palavraMinuscula) ?? irregularesPadrao[palavraMinuscula];
}

export function obterSingularIrregular(palavraMinuscula: string): string | undefined {
    return (
        irregularesReversoPersonalizados.get(palavraMinuscula) ??
        irregularesReversoPadrao.get(palavraMinuscula)
    );
}

export function ehInvariavel(palavraMinuscula: string): boolean {
    return (
        invariaveisPersonalizadas.has(palavraMinuscula) ||
        palavrasInvariaveis.includes(palavraMinuscula)
    );
}

export function obterSigla(palavraMinuscula: string): string | undefined {
    return (
        siglasPersonalizadas.get(palavraMinuscula) ??
        siglasPadraoMapa.get(palavraMinuscula)
    );
}

export function obterTodasAsSiglas(): string[] {
    const combinadas = new Map<string, string>([
        ...siglasPadraoMapa.entries(),
        ...siglasPersonalizadas.entries(),
    ]);
    return Array.from(combinadas.values());
}

export function obterGeneroRegistrado(palavraMinuscula: string): Genero | undefined {
    return generosPersonalizados.get(palavraMinuscula) ?? generosPadrao[palavraMinuscula];
}
