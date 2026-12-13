import { ditongos, pluralizar, singularizar } from "..";

describe('Casos de Sucesso', () => {
    describe('Ditongos', () => {
        it('ditongos, palavra sem ditongos', () => {
            expect(ditongos("artigo")).toStrictEqual([]);
        });

        it('ditongos, palavra com 1 ditongo', () => {
            expect(ditongos("mãe")).toStrictEqual(["ãe"]);
        });

        it('ditongos, palavra com 2 ditongos', () => {
            expect(ditongos("roupão")).toStrictEqual(["ou", "ão"]);
        });

        it('ditongos, vogais acentuadas adicionais (â, õ, ú)', () => {
            expect(ditongos("corações")).toStrictEqual(["õe"]);
            expect(ditongos("saúde")).toStrictEqual(["aú"]);
            expect(ditongos("câmbio")).toStrictEqual(["io"]);
        });
    });

    describe('Pluralizar', () => {
        it('pluralizar, vazio', () => {
            expect(pluralizar("")).toBe("");
        });

        it('pluralizar, trivial: "s" adicionado ao final da palavra.', () => {
            expect(pluralizar("artigo")).toBe("artigos");
            expect(pluralizar("casa")).toBe("casas");
        });

        it('pluralizar, preservação de caixa.', () => {
            expect(pluralizar("Usuario")).toBe("Usuarios");
            expect(pluralizar("USUARIO")).toBe("USUARIOS");
            expect(pluralizar("Ação")).toBe("Ações");
            expect(pluralizar("AÇÃO")).toBe("AÇÕES");
            expect(pluralizar("Álbum")).toBe("Álbuns");
        });

        it('pluralizar, palavras invariáveis e terminadas em "x".', () => {
            expect(pluralizar("clímax")).toBe("clímax");
            expect(pluralizar("tórax")).toBe("tórax");
            expect(pluralizar("lápis")).toBe("lápis");
            expect(pluralizar("ônibus")).toBe("ônibus");
            expect(pluralizar("vírus")).toBe("vírus");
            expect(pluralizar("status")).toBe("status");
        });

        it('pluralizar, palavras terminadas em "m".', () => {
            expect(pluralizar("álbum")).toBe("álbuns");
            expect(pluralizar("jovem")).toBe("jovens");
            expect(pluralizar("som")).toBe("sons");
            expect(pluralizar("homem")).toBe("homens");
            expect(pluralizar("item")).toBe("itens");
        });

        it('pluralizar, palavras terminadas em "r" ou "z".', () => {
            expect(pluralizar("açúcar")).toBe("açúcares");
            expect(pluralizar("algoz")).toBe("algozes");
            expect(pluralizar("catéter")).toBe("catéteres");
            expect(pluralizar("raiz")).toBe("raízes");
            expect(pluralizar("juiz")).toBe("juízes");
        });

        it('pluralizar, palavras terminadas em "l" (oxítonas e paroxítonas).', () => {
            expect(pluralizar("varal")).toBe("varais");
            expect(pluralizar("fuzil")).toBe("fuzis");
            expect(pluralizar("canil")).toBe("canis");
            expect(pluralizar("perfil")).toBe("perfis");
            expect(pluralizar("aluguel")).toBe("aluguéis");
            expect(pluralizar("lençol")).toBe("lençóis");
            expect(pluralizar("azul")).toBe("azuis");
            // Paroxítonas terminadas em -el, -il, -ol
            expect(pluralizar("fácil")).toBe("fáceis");
            expect(pluralizar("útil")).toBe("úteis");
            expect(pluralizar("difícil")).toBe("difíceis");
            expect(pluralizar("móvel")).toBe("móveis");
            expect(pluralizar("variável")).toBe("variáveis");
            expect(pluralizar("álcool")).toBe("álcoois");
        });

        it('pluralizar, palavras terminadas em "ão".', () => {
            expect(pluralizar("ação")).toBe("ações");
            expect(pluralizar("permissão")).toBe("permissões");
            expect(pluralizar("botão")).toBe("botões");
            expect(pluralizar("cidadão")).toBe("cidadãos");
            expect(pluralizar("órgão")).toBe("órgãos");
            expect(pluralizar("mão")).toBe("mãos");
            expect(pluralizar("pão")).toBe("pães");
            expect(pluralizar("cão")).toBe("cães");
            expect(pluralizar("capitão")).toBe("capitães");
        });

        it('pluralizar, palavras terminadas em "s" oxítonas e irregulares.', () => {
            expect(pluralizar("português")).toBe("portugueses");
            expect(pluralizar("japonês")).toBe("japoneses");
            expect(pluralizar("mês")).toBe("meses");
            expect(pluralizar("gás")).toBe("gases");
            expect(pluralizar("país")).toBe("países");
            expect(pluralizar("mal")).toBe("males");
            expect(pluralizar("cônsul")).toBe("cônsules");
        });

        it('pluralizar, palavras compostas ligadas por preposição.', () => {
            expect(pluralizar("item_de_pedido")).toBe("itens_de_pedido");
            expect(pluralizar("item-de-pedido")).toBe("itens-de-pedido");
            expect(pluralizar("tipo de usuário")).toBe("tipos de usuário");
        });
    });

    describe('Singularizar', () => {
        it('singularizar, vazio e já no singular.', () => {
            expect(singularizar("")).toBe("");
            expect(singularizar("casa")).toBe("casa");
            expect(singularizar("usuario")).toBe("usuario");
        });

        it('singularizar, trivial: "s" removido do final da palavra.', () => {
            expect(singularizar("artigos")).toBe("artigo");
            expect(singularizar("clientes")).toBe("cliente");
            expect(singularizar("cidades")).toBe("cidade");
            expect(singularizar("classes")).toBe("classe");
            expect(singularizar("mestres")).toBe("mestre");
            expect(singularizar("árvores")).toBe("árvore");
        });

        it('singularizar, preservação de caixa.', () => {
            expect(singularizar("Usuarios")).toBe("Usuario");
            expect(singularizar("USUARIOS")).toBe("USUARIO");
            expect(singularizar("Ações")).toBe("Ação");
            expect(singularizar("AÇÕES")).toBe("AÇÃO");
        });

        it('singularizar, palavras invariáveis e terminadas em "x".', () => {
            expect(singularizar("clímax")).toBe("clímax");
            expect(singularizar("tórax")).toBe("tórax");
            expect(singularizar("lápis")).toBe("lápis");
            expect(singularizar("ônibus")).toBe("ônibus");
            expect(singularizar("status")).toBe("status");
        });

        it('singularizar, palavras terminadas em "m".', () => {
            expect(singularizar("álbuns")).toBe("álbum");
            expect(singularizar("jovens")).toBe("jovem");
            expect(singularizar("sons")).toBe("som");
            expect(singularizar("homens")).toBe("homem");
            expect(singularizar("itens")).toBe("item");
        });

        it('singularizar, palavras terminadas em "r" ou "z".', () => {
            expect(singularizar("açúcares")).toBe("açúcar");
            expect(singularizar("algozes")).toBe("algoz");
            expect(singularizar("catéteres")).toBe("catéter");
            expect(singularizar("raízes")).toBe("raiz");
            expect(singularizar("juízes")).toBe("juiz");
        });

        it('singularizar, palavras terminadas em "is", "éis", "eis", "óis", "uis".', () => {
            expect(singularizar("varais")).toBe("varal");
            expect(singularizar("fuzis")).toBe("fuzil");
            expect(singularizar("canis")).toBe("canil");
            expect(singularizar("perfis")).toBe("perfil");
            expect(singularizar("aluguéis")).toBe("aluguel");
            expect(singularizar("lençóis")).toBe("lençol");
            expect(singularizar("azuis")).toBe("azul");
            expect(singularizar("fáceis")).toBe("fácil");
            expect(singularizar("móveis")).toBe("móvel");
            expect(singularizar("variáveis")).toBe("variável");
            expect(singularizar("álcoois")).toBe("álcool");
            expect(singularizar("abacaxis")).toBe("abacaxi");
            expect(singularizar("táxis")).toBe("táxi");
            expect(singularizar("pais")).toBe("pai");
            expect(singularizar("países")).toBe("país");
        });

        it('singularizar, palavras terminadas em "ões", "ães", "ãos" e "eses".', () => {
            expect(singularizar("ações")).toBe("ação");
            expect(singularizar("permissões")).toBe("permissão");
            expect(singularizar("cidadãos")).toBe("cidadão");
            expect(singularizar("mãos")).toBe("mão");
            expect(singularizar("pães")).toBe("pão");
            expect(singularizar("capitães")).toBe("capitão");
            expect(singularizar("portugueses")).toBe("português");
            expect(singularizar("meses")).toBe("mês");
            expect(singularizar("gases")).toBe("gás");
        });

        it('singularizar, palavras compostas ligadas por preposição.', () => {
            expect(singularizar("itens_de_pedido")).toBe("item_de_pedido");
            expect(singularizar("itens-de-pedido")).toBe("item-de-pedido");
            expect(singularizar("tipos de usuário")).toBe("tipo de usuário");
        });
    });
});
