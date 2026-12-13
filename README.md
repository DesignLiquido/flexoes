# Flexões

Biblioteca de flexões e transformações de texto para a língua portuguesa em TypeScript/JavaScript, pensada para frameworks, ORMs e ferramentas como o [Líquido](https://github.com/DesignLiquido/liquido).

## Funções

### Número e Fonologia

#### `pluralizar(palavra)`
Dada uma palavra no singular, devolve a palavra correspondente no plural, preservando a caixa original e suportando regras de `-ão` (`-ões`/`-ãos`/`-ães`), `-l` (oxítonas e paroxítonas), `-m`, `-r`, `-z`, `-s`, irregulares, invariáveis e substantivos compostos ligados por preposição (`item_de_pedido` → `itens_de_pedido`).

#### `singularizar(palavra)`
Dada uma palavra no plural, devolve a palavra correspondente no singular, preservando a caixa original e revertendo as regras de pluralização.

#### `ditongos(palavra)`
Encontra todos os ditongos em uma palavra.

---

### Transformações de Caixa e Convenções de ORM

#### `removerAcentos(texto)` / `transliterar(texto)`
Remove acentos, sinais diacríticos e cedilha (`"Ação de Usuário"` → `"Acao de Usuario"`).

#### `sublinhar(texto)`
Converte identificadores para `snake_case`, respeitando siglas (`"DataNascimento"` → `"data_nascimento"`, `"UsuarioCPF"` → `"usuario_cpf"`).

#### `hifenizar(texto)`
Converte identificadores para `kebab-case` (`"ItemPedido"` → `"item-pedido"`).

#### `camelizar(texto, primeiraMaiuscula?)` / `pascalizar(texto)`
Converte para `camelCase` ou `PascalCase`, preservando siglas registradas (`"usuario_cpf"` → `"usuarioCPF"` / `"UsuarioCPF"`).

#### `parametrizar(texto, separador?)` / `slugificar(texto, separador?)`
Gera slugs seguros para URLs (`"Ação de Usuário #1!"` → `"acao-de-usuario-1"`).

#### `tabelizar(texto, opcoes?)`
Converte um nome de classe/modelo para nome de tabela em `snake_case` no plural (`"ItemPedido"` → `"itens_pedido"`, `"ItemDePedido"` → `"itens_de_pedido"`).

#### `classificar(texto)`
Converte um nome de tabela para nome de classe/modelo em `PascalCase` no singular (`"itens_pedido"` → `"ItemPedido"`, `"usuarios"` → `"Usuario"`).

#### `chaveEstrangeira(texto, opcoes?)`
Gera nomes de colunas de chave estrangeira (`"Usuario"` → `"usuario_id"`, ou `"id_usuario"` com `{ posicao: 'prefixo' }`).

---

### Humanização e Regras Linguísticas

#### `humanizar(texto, opcoes?)`
Transforma identificadores em rótulos legíveis (`"data_nascimento"` → `"Data nascimento"`, `"usuario_id"` → `"Usuario"`, `"cpf_usuario"` → `"CPF usuario"`).

#### `titularizar(texto)`
Aplica capitalização de título respeitando preposições e artigos do português e preservando siglas (`"relatório de vendas do mês"` → `"Relatório de Vendas do Mês"`).

#### `quantificar(quantidade, palavra, incluirNumero?)`
Combina uma quantidade com o singular ou plural adequado (`quantificar(3, "item")` → `"3 itens"`).

#### `ordinalizar(numero, genero?)`
Formata números ordinais (`ordinalizar(1)` → `"1º"`, `ordinalizar(1, "feminino")` → `"1ª"`).

#### `genero(palavra)`, `artigoDefinido(palavra, plural?)`, `artigoIndefinido(palavra, plural?)`, `comArtigoDefinido(palavra, plural?)`, `comArtigoIndefinido(palavra, plural?)`
Infere o gênero gramatical e gera artigos adequados (`comArtigoDefinido("categoria")` → `"a categoria"`, `comArtigoDefinido("sistema")` → `"o sistema"`).

---

### Extensibilidade

Projetos consumidores podem registrar regras específicas do seu domínio em tempo de execução:

- `adicionarIrregular(singular, plural)`
- `adicionarInvariavel(palavra)`
- `adicionarSigla(sigla)`
- `adicionarGenero(palavra, genero)`
- `limparRegrasPersonalizadas()`
