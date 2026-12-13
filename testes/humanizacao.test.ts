import {
    artigoDefinido,
    artigoIndefinido,
    comArtigoDefinido,
    comArtigoIndefinido,
    genero,
    humanizar,
    ordinalizar,
    quantificar,
    titularizar,
} from "..";

describe('Humanização e Regras Linguísticas', () => {
    describe('humanizar', () => {
        it('formata identificadores para rótulos legíveis', () => {
            expect(humanizar("data_nascimento")).toBe("Data nascimento");
            expect(humanizar("dataNascimento")).toBe("Data nascimento");
            expect(humanizar("usuario_id")).toBe("Usuario");
            expect(humanizar("id_usuario")).toBe("Usuario");
            expect(humanizar("cpf_usuario")).toBe("CPF usuario");
            expect(humanizar("data_nascimento", { capitalizar: false })).toBe("data nascimento");
            expect(humanizar("")).toBe("");
        });
    });

    describe('titularizar', () => {
        it('mantém preposições e artigos em minúsculas e preserva siglas', () => {
            expect(titularizar("relatorio_de_vendas_do_mes")).toBe("Relatorio de Vendas do Mes");
            expect(titularizar("relatório de vendas do mês")).toBe("Relatório de Vendas do Mês");
            expect(titularizar("a arte da guerra")).toBe("A Arte da Guerra");
            expect(titularizar("cadastro_de_cpf_e_cnpj")).toBe("Cadastro de CPF e CNPJ");
            expect(titularizar("")).toBe("");
        });
    });

    describe('quantificar', () => {
        it('escolhe singular ou plural conforme a quantidade', () => {
            expect(quantificar(1, "item")).toBe("1 item");
            expect(quantificar(-1, "itens")).toBe("-1 item");
            expect(quantificar(0, "item")).toBe("0 itens");
            expect(quantificar(3, "item")).toBe("3 itens");
            expect(quantificar(3, "ação")).toBe("3 ações");
            expect(quantificar(3, "item", false)).toBe("itens");
        });
    });

    describe('ordinalizar', () => {
        it('formata números ordinais no masculino e feminino', () => {
            expect(ordinalizar(1)).toBe("1º");
            expect(ordinalizar(23, 'masculino')).toBe("23º");
            expect(ordinalizar(1, 'feminino')).toBe("1ª");
            expect(ordinalizar(2, 'feminino')).toBe("2ª");
        });
    });

    describe('genero e artigos', () => {
        it('identifica gênero gramatical com exceções e heurísticas', () => {
            expect(genero("usuário")).toBe("masculino");
            expect(genero("categoria")).toBe("feminino");
            expect(genero("permissão")).toBe("feminino");
            expect(genero("permissões")).toBe("feminino");
            expect(genero("entidade")).toBe("feminino");
            expect(genero("mensagem")).toBe("feminino");
            expect(genero("sistema")).toBe("masculino");
            expect(genero("problema")).toBe("masculino");
            expect(genero("dia")).toBe("masculino");
            expect(genero("mapa")).toBe("masculino");
            expect(genero("chave")).toBe("feminino");
            expect(genero("mão")).toBe("feminino");
        });

        it('gera artigos definidos e indefinidos corretamente', () => {
            expect(artigoDefinido("usuário")).toBe("o");
            expect(artigoDefinido("usuários")).toBe("os");
            expect(artigoDefinido("categoria")).toBe("a");
            expect(artigoDefinido("categorias")).toBe("as");

            expect(artigoIndefinido("usuário")).toBe("um");
            expect(artigoIndefinido("usuários")).toBe("uns");
            expect(artigoIndefinido("categoria")).toBe("uma");
            expect(artigoIndefinido("categorias")).toBe("umas");

            expect(comArtigoDefinido("usuário")).toBe("o usuário");
            expect(comArtigoDefinido("categoria")).toBe("a categoria");
            expect(comArtigoDefinido("permissões")).toBe("as permissões");
            expect(comArtigoIndefinido("sistema")).toBe("um sistema");
            expect(comArtigoIndefinido("mensagem")).toBe("uma mensagem");
        });
    });
});
