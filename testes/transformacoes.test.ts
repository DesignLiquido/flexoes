import {
    camelizar,
    chaveEstrangeira,
    classificar,
    hifenizar,
    parametrizar,
    pascalizar,
    removerAcentos,
    slugificar,
    sublinhar,
    tabelizar,
    transliterar,
} from "..";

describe('Transformações e Convenções de ORM', () => {
    describe('removerAcentos / transliterar', () => {
        it('remove acentos e cedilha preservando caixa', () => {
            expect(removerAcentos("Ação de Usuário")).toBe("Acao de Usuario");
            expect(transliterar("coração, ônibus, açúcar")).toBe("coracao, onibus, acucar");
            expect(removerAcentos("")).toBe("");
        });
    });

    describe('sublinhar (snake_case)', () => {
        it('converte PascalCase, camelCase, kebab-case e siglas', () => {
            expect(sublinhar("DataNascimento")).toBe("data_nascimento");
            expect(sublinhar("dataNascimento")).toBe("data_nascimento");
            expect(sublinhar("UsuarioCPF")).toBe("usuario_cpf");
            expect(sublinhar("HTTPRequest")).toBe("http_request");
            expect(sublinhar("item-de-pedido")).toBe("item_de_pedido");
            expect(sublinhar("AçãoDeUsuário")).toBe("ação_de_usuário");
            expect(sublinhar("")).toBe("");
        });
    });

    describe('hifenizar (kebab-case)', () => {
        it('converte identificadores para kebab-case', () => {
            expect(hifenizar("ItemPedido")).toBe("item-pedido");
            expect(hifenizar("item_pedido")).toBe("item-pedido");
            expect(hifenizar("UsuarioCPF")).toBe("usuario-cpf");
            expect(hifenizar("")).toBe("");
        });
    });

    describe('camelizar e pascalizar', () => {
        it('converte para camelCase preservando siglas após a primeira palavra', () => {
            expect(camelizar("data_nascimento")).toBe("dataNascimento");
            expect(camelizar("usuario_cpf")).toBe("usuarioCPF");
            expect(camelizar("cpf_usuario")).toBe("cpfUsuario");
            expect(camelizar("item-de-pedido")).toBe("itemDePedido");
            expect(camelizar("")).toBe("");
        });

        it('converte para PascalCase preservando siglas', () => {
            expect(camelizar("data_nascimento", true)).toBe("DataNascimento");
            expect(pascalizar("usuario_cpf")).toBe("UsuarioCPF");
            expect(pascalizar("cpf_usuario")).toBe("CPFUsuario");
            expect(pascalizar("item_de_pedido")).toBe("ItemDePedido");
        });
    });

    describe('parametrizar / slugificar', () => {
        it('gera slugs limpos para URLs', () => {
            expect(parametrizar("Ação de Usuário #1!")).toBe("acao-de-usuario-1");
            expect(slugificar("  Relatório: Vendas & Lucros (2026)  ")).toBe("relatorio-vendas-lucros-2026");
            expect(parametrizar("Ação de Usuário", "_")).toBe("acao_de_usuario");
            expect(parametrizar("")).toBe("");
        });
    });

    describe('tabelizar e classificar', () => {
        it('converte modelos em nomes de tabelas em português', () => {
            expect(tabelizar("Usuario")).toBe("usuarios");
            expect(tabelizar("ItemPedido")).toBe("itens_pedido");
            expect(tabelizar("ItemDePedido")).toBe("itens_de_pedido");
            expect(tabelizar("CategoriaProduto")).toBe("categorias_produto");
            expect(tabelizar("Ação")).toBe("ações");
            expect(tabelizar("Ação", { removerAcentos: true })).toBe("acoes");
            expect(tabelizar("")).toBe("");
        });

        it('converte nomes de tabelas em nomes de modelos/classes', () => {
            expect(classificar("usuarios")).toBe("Usuario");
            expect(classificar("itens_pedido")).toBe("ItemPedido");
            expect(classificar("itens_de_pedido")).toBe("ItemDePedido");
            expect(classificar("item_pedidos")).toBe("ItemPedido");
            expect(classificar("usuarios_cpf")).toBe("UsuarioCPF");
            expect(classificar("")).toBe("");
        });
    });

    describe('chaveEstrangeira', () => {
        it('gera chave estrangeira no padrão sufixo e prefixo', () => {
            expect(chaveEstrangeira("Usuario")).toBe("usuario_id");
            expect(chaveEstrangeira("usuarios")).toBe("usuario_id");
            expect(chaveEstrangeira("ItemPedido")).toBe("item_pedido_id");
            expect(chaveEstrangeira("Usuario", { posicao: 'prefixo' })).toBe("id_usuario");
            expect(chaveEstrangeira("Usuario", { separador: '' })).toBe("usuarioid");
            expect(chaveEstrangeira("Ação", { removerAcentos: true })).toBe("acao_id");
            expect(chaveEstrangeira("")).toBe("");
        });
    });
});
