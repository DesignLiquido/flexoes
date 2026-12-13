import {
    adicionarGenero,
    adicionarInvariavel,
    adicionarIrregular,
    adicionarSigla,
    camelizar,
    comArtigoDefinido,
    genero,
    limparRegrasPersonalizadas,
    pluralizar,
    singularizar,
    titularizar,
} from "..";

describe('Registro de Regras Personalizadas', () => {
    afterEach(() => {
        limparRegrasPersonalizadas();
    });

    it('permite adicionar plurais irregulares personalizados', () => {
        adicionarIrregular('foo', 'foes');
        expect(pluralizar('foo')).toBe('foes');
        expect(pluralizar('Foo')).toBe('Foes');
        expect(singularizar('foes')).toBe('foo');
    });

    it('permite adicionar palavras invariáveis personalizadas', () => {
        adicionarInvariavel('pix');
        expect(pluralizar('pix')).toBe('pix');
        expect(singularizar('pix')).toBe('pix');
    });

    it('permite adicionar siglas personalizadas', () => {
        adicionarSigla('NFSe');
        expect(camelizar('emitir_nfse')).toBe('emitirNFSe');
        expect(titularizar('emissao_de_nfse')).toBe('Emissao de NFSe');
    });

    it('permite adicionar gêneros personalizados', () => {
        adicionarGenero('sprint', 'feminino');
        expect(genero('sprint')).toBe('feminino');
        expect(comArtigoDefinido('sprint')).toBe('a sprint');
    });
});
