export type Genero = 'masculino' | 'feminino';

/**
 * Palavras terminadas em "-ão" cujo plural é "-ãos".
 */
export const palavrasAoParaAos: string[] = [
    'acórdão',
    'bênção',
    'chão',
    'cidadão',
    'cortesão',
    'cristão',
    'grão',
    'irmão',
    'mão',
    'órfão',
    'órgão',
    'pagão',
    'sótão',
    'vão',
];

/**
 * Palavras terminadas em "-ão" cujo plural é "-ães".
 */
export const palavrasAoParaAes: string[] = [
    'alemão',
    'bastão',
    'cão',
    'capelão',
    'capitão',
    'catalão',
    'charlatão',
    'escrivão',
    'guardião',
    'pão',
    'sacristão',
    'tabelião',
];

/**
 * Mapa padrão de plurais irregulares (singular -> plural) em minúsculas.
 */
export const irregularesPadrao: Record<string, string> = {
    'álcool': 'álcoois',
    'árvore': 'árvores',
    'caráter': 'caracteres',
    'cônsul': 'cônsules',
    'difícil': 'difíceis',
    'dócil': 'dóceis',
    'estéril': 'estéreis',
    'fácil': 'fáceis',
    'fóssil': 'fósseis',
    'frágil': 'frágeis',
    'gás': 'gases',
    'hábil': 'hábeis',
    'inútil': 'inúteis',
    'juiz': 'juízes',
    'júnior': 'juniores',
    'mal': 'males',
    'mês': 'meses',
    'pai': 'pais',
    'país': 'países',
    'portátil': 'portáteis',
    'projétil': 'projéteis',
    'raiz': 'raízes',
    'réptil': 'répteis',
    'sênior': 'seniores',
    'têxtil': 'têxteis',
    'útil': 'úteis',
    'versátil': 'versáteis',
    'volátil': 'voláteis',
    'ágil': 'ágeis',
};

/**
 * Palavras terminadas em "-i" cujo plural termina em "-is" (não vêm de "-il").
 */
export const palavrasTerminadasEmI: string[] = [
    'abacaxi',
    'biquíni',
    'caqui',
    'colibri',
    'dândi',
    'guri',
    'jabuti',
    'júri',
    'quivi',
    'rubi',
    'saci',
    'táxi',
    'tupi',
    'zumbi',
];

/**
 * Palavras terminadas em "-ês" cujo plural é "-eses".
 */
export const palavrasTerminadasEmEsOxitona: string[] = [
    'burguês',
    'camponês',
    'chinês',
    'cortês',
    'dinamarquês',
    'escocês',
    'finlandês',
    'francês',
    'freguês',
    'holandês',
    'inglês',
    'irlandês',
    'japonês',
    'libanês',
    'marquês',
    'montanhês',
    'norueguês',
    'polonês',
    'português',
    'tailandês',
];

/**
 * Preposições e artigos mantidos em minúsculas em títulos em português.
 */
export const preposicoesEArtigos: string[] = [
    'a', 'à', 'as', 'às',
    'o', 'os',
    'um', 'uma', 'uns', 'umas',
    'de', 'da', 'do', 'das', 'dos',
    'em', 'na', 'no', 'nas', 'nos',
    'por', 'pela', 'pelo', 'pelas', 'pelos',
    'para', 'com', 'sem', 'sob', 'sobre',
    'entre', 'até', 'após',
    'e', 'ou', 'nem',
];

/**
 * Preposições que ligam substantivos em identificadores compostos (ex.: item_de_pedido -> itens_de_pedido).
 */
export const preposicoesCompostas: string[] = [
    'de', 'da', 'do', 'das', 'dos',
    'para', 'com', 'em', 'por', 'sem',
];

/**
 * Siglas padrão preservadas em transformações de caixa.
 */
export const siglasPadrao: string[] = [
    'API',
    'CEP',
    'CNPJ',
    'CPF',
    'CSS',
    'HTML',
    'HTTP',
    'HTTPS',
    'ID',
    'IP',
    'JSON',
    'PIX',
    'RG',
    'SQL',
    'UF',
    'URI',
    'URL',
    'UUID',
    'XML',
];

/**
 * Mapa de substantivos cujo gênero gramatical foge da heurística simples (-a/-o).
 */
export const generosPadrao: Record<string, Genero> = {
    // Masculinos terminados em -a ou ambíguos
    'alvará': 'masculino',
    'clima': 'masculino',
    'cometa': 'masculino',
    'crachá': 'masculino',
    'dia': 'masculino',
    'diagrama': 'masculino',
    'dilema': 'masculino',
    'emblema': 'masculino',
    'esquema': 'masculino',
    'idioma': 'masculino',
    'mapa': 'masculino',
    'planeta': 'masculino',
    'poema': 'masculino',
    'problema': 'masculino',
    'programa': 'masculino',
    'sintoma': 'masculino',
    'sistema': 'masculino',
    'sofá': 'masculino',
    'tema': 'masculino',
    'teorema': 'masculino',
    'trauma': 'masculino',

    // Femininos terminados em -o ou consoante/outras vogais
    'arte': 'feminino',
    'árvore': 'feminino',
    'base': 'feminino',
    'chave': 'feminino',
    'classe': 'feminino',
    'cor': 'feminino',
    'cruz': 'feminino',
    'diretriz': 'feminino',
    'dor': 'feminino',
    'fase': 'feminino',
    'flor': 'feminino',
    'fonte': 'feminino',
    'foto': 'feminino',
    'frase': 'feminino',
    'interface': 'feminino',
    'lei': 'feminino',
    'libido': 'feminino',
    'luz': 'feminino',
    'mãe': 'feminino',
    'mão': 'feminino',
    'matriz': 'feminino',
    'morte': 'feminino',
    'moto': 'feminino',
    'mulher': 'feminino',
    'noite': 'feminino',
    'nuvem': 'feminino',
    'ordem': 'feminino',
    'parte': 'feminino',
    'paz': 'feminino',
    'ponte': 'feminino',
    'raiz': 'feminino',
    'rede': 'feminino',
    'sede': 'feminino',
    'sorte': 'feminino',
    'tribo': 'feminino',
    'vez': 'feminino',
    'voz': 'feminino',
};
