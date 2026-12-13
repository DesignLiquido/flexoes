import { preposicoesCompostas } from './dicionarios';
import { pluralizar, singularizar } from './numero';
import { obterSigla } from './registro';

export interface OpcoesTabelizar {
    /**
     * Quando verdadeiro, remove acentos e cedilha do nome da tabela (ex.: "Ação" -> "acoes").
     * Padrão: false.
     */
    removerAcentos?: boolean;
}

export interface OpcoesChaveEstrangeira {
    /**
     * Define se o identificador fica no final ("usuario_id") ou no início ("id_usuario").
     * Padrão: 'sufixo'.
     */
    posicao?: 'sufixo' | 'prefixo';
    /**
     * Separador entre o nome do modelo e o identificador.
     * Padrão: '_'.
     */
    separador?: string;
    /**
     * Nome do campo identificador.
     * Padrão: 'id'.
     */
    identificador?: string;
    /**
     * Quando verdadeiro, remove acentos e cedilha da chave estrangeira.
     * Padrão: false.
     */
    removerAcentos?: boolean;
}

/**
 * Remove acentos, sinais diacríticos e cedilha de um texto em português.
 * Ex.: "Ação de Usuário" -> "Acao de Usuario".
 */
export function removerAcentos(texto: string): string {
    if (!texto) {
        return texto;
    }

    return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Alias semântico para removerAcentos (equivalente a transliterate).
 */
export const transliterar = removerAcentos;

/**
 * Divide um identificador ou frase em palavras individuais, respeitando
 * camelCase, PascalCase, snake_case, kebab-case, espaços e siglas.
 */
export function dividirPalavras(texto: string): string[] {
    if (!texto) {
        return [];
    }

    const normalizado = texto
        .trim()
        // Separa acrônimo seguido de palavra capitalizada: "HTTPRequest" -> "HTTP Request"
        .replace(/([A-ZÀ-ÖØ-Þ]+)([A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ])/g, '$1 $2')
        // Separa letra minúscula ou dígito seguido de maiúscula: "usuarioCPF" -> "usuario CPF"
        .replace(/([a-zà-öø-ÿ0-9])([A-ZÀ-ÖØ-Þ])/g, '$1 $2')
        // Substitui separadores comuns por espaços
        .replace(/[_\-\s./]+/g, ' ')
        .trim();

    if (!normalizado) {
        return [];
    }

    return normalizado.split(' ').filter(Boolean);
}

/**
 * Converte um texto para snake_case.
 * Ex.: "DataNascimento" -> "data_nascimento", "UsuarioCPF" -> "usuario_cpf".
 */
export function sublinhar(texto: string): string {
    if (!texto) {
        return texto;
    }

    return dividirPalavras(texto)
        .map((palavra) => palavra.toLocaleLowerCase('pt'))
        .join('_');
}

/**
 * Converte um texto para kebab-case (hifenizado).
 * Ex.: "ItemPedido" -> "item-pedido", "item_pedido" -> "item-pedido".
 */
export function hifenizar(texto: string): string {
    if (!texto) {
        return texto;
    }

    return dividirPalavras(texto)
        .map((palavra) => palavra.toLocaleLowerCase('pt'))
        .join('-');
}

function capitalizarPalavra(palavra: string): string {
    if (!palavra) {
        return palavra;
    }

    const minuscula = palavra.toLocaleLowerCase('pt');
    return minuscula[0].toLocaleUpperCase('pt') + minuscula.slice(1);
}

/**
 * Converte um texto para camelCase (padrão) ou PascalCase (quando primeiraMaiuscula = true).
 * Preserva siglas registradas (ex.: "usuario_cpf" -> "usuarioCPF", "UsuarioCPF").
 */
export function camelizar(texto: string, primeiraMaiuscula = false): string {
    if (!texto) {
        return texto;
    }

    const palavras = dividirPalavras(texto);
    return palavras
        .map((palavra, indice) => {
            const minuscula = palavra.toLocaleLowerCase('pt');
            const sigla = obterSigla(minuscula);

            if (indice === 0 && !primeiraMaiuscula) {
                return minuscula;
            }

            if (sigla) {
                return sigla;
            }

            return capitalizarPalavra(minuscula);
        })
        .join('');
}

/**
 * Converte um texto para PascalCase (atalho para camelizar(texto, true)).
 */
export function pascalizar(texto: string): string {
    return camelizar(texto, true);
}

/**
 * Gera uma versão segura para URLs (slug), transliterando acentos e removendo símbolos.
 * Ex.: "Ação de Usuário #1!" -> "acao-de-usuario-1".
 */
export function parametrizar(texto: string, separador = '-'): string {
    if (!texto) {
        return texto;
    }

    const semAcentos = removerAcentos(texto).toLocaleLowerCase('pt');
    const separadorEscapado = separador.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return semAcentos
        .replace(/[^a-z0-9]+/g, separador)
        .replace(new RegExp(`^${separadorEscapado}+|${separadorEscapado}+$`, 'g'), '');
}

/**
 * Alias para parametrizar.
 */
export const slugificar = parametrizar;

/**
 * Converte um nome de classe/modelo para nome de tabela em snake_case no plural.
 * Em nomes compostos em português, pluraliza o núcleo do substantivo:
 * - "Usuario" -> "usuarios"
 * - "ItemPedido" -> "itens_pedido"
 * - "ItemDePedido" -> "itens_de_pedido"
 */
export function tabelizar(texto: string, opcoes: OpcoesTabelizar = {}): string {
    if (!texto) {
        return texto;
    }

    const palavras = dividirPalavras(texto).map((p) => p.toLocaleLowerCase('pt'));
    if (palavras.length === 0) {
        return '';
    }

    const indicePreposicao = palavras.findIndex(
        (palavra, indice) => indice > 0 && preposicoesCompostas.includes(palavra)
    );

    const indiceAlvo = indicePreposicao > 0 ? indicePreposicao - 1 : 0;
    const resultado = [...palavras];
    resultado[indiceAlvo] = pluralizar(palavras[indiceAlvo]);

    const tabela = resultado.join('_');
    return opcoes.removerAcentos ? removerAcentos(tabela) : tabela;
}

/**
 * Converte um nome de tabela (snake_case no plural) para nome de classe/modelo em PascalCase no singular.
 * - "usuarios" -> "Usuario"
 * - "itens_pedido" -> "ItemPedido"
 * - "itens_de_pedido" -> "ItemDePedido"
 * - "item_pedidos" -> "ItemPedido"
 */
export function classificar(texto: string): string {
    if (!texto) {
        return texto;
    }

    const palavras = dividirPalavras(texto).map((p) => p.toLocaleLowerCase('pt'));
    if (palavras.length === 0) {
        return '';
    }

    const indicePreposicao = palavras.findIndex(
        (palavra, indice) => indice > 0 && preposicoesCompostas.includes(palavra)
    );

    const resultado = [...palavras];
    if (indicePreposicao > 0) {
        resultado[indicePreposicao - 1] = singularizar(palavras[indicePreposicao - 1]);
    } else if (palavras.length === 1) {
        resultado[0] = singularizar(palavras[0]);
    } else {
        const primeiraSingular = singularizar(palavras[0]);
        if (primeiraSingular !== palavras[0]) {
            resultado[0] = primeiraSingular;
        } else {
            const ultimoIndice = palavras.length - 1;
            resultado[ultimoIndice] = singularizar(palavras[ultimoIndice]);
        }
    }

    return pascalizar(resultado.join('_'));
}

/**
 * Gera o nome de uma coluna de chave estrangeira a partir do nome de um modelo/tabela.
 * - chaveEstrangeira("Usuario") -> "usuario_id"
 * - chaveEstrangeira("Usuario", { posicao: "prefixo" }) -> "id_usuario"
 * - chaveEstrangeira("ItemPedido") -> "item_pedido_id"
 */
export function chaveEstrangeira(
    texto: string,
    opcoes: OpcoesChaveEstrangeira = {}
): string {
    if (!texto) {
        return texto;
    }

    const {
        posicao = 'sufixo',
        separador = '_',
        identificador = 'id',
        removerAcentos: deveRemoverAcentos = false,
    } = opcoes;

    const baseSingular = sublinhar(classificar(texto));
    const base = deveRemoverAcentos ? removerAcentos(baseSingular) : baseSingular;

    if (posicao === 'prefixo') {
        return `${identificador}${separador}${base}`;
    }

    return `${base}${separador}${identificador}`;
}
