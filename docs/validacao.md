# Cenários de aceite

Valores monetários arredondados ao centavo. As regras vêm de
`regras-financeiras.md`. Resultados esperados não significam execução ou aprovação
visual pelo SME. Comando financeiro/JSON:
`node --test docs\prototipo\tests\prototype.test.cjs`.

CT-001 a CT-005 preservam o orçamento original como referência de compatibilidade
dos arquivos anteriores. O exemplo novo com iluminação corrigida está em CT-007.

## CT-001 — Orçamento-base original

Itens: R$ 98.473,60; markup 2,5; viagem R$ 8.100,00; 25 dias, uma equipe,
consumíveis semanais R$ 225,00; desconto 20%.
RT 10%, vendedor 4%, conferente 2%, imposto 10%.
Entrada R$ 160.000,00, três parcelas em 30/60/90 dias, antecipação 3% ao mês.

| Resultado | Esperado |
|---|---:|
| Consumíveis | R$ 1.125,00 |
| Repasses protegidos | R$ 9.225,00 |
| Preço antes do desconto | R$ 257.715,25 |
| Venda | R$ 206.172,20 |
| RT | R$ 19.694,72 |
| Vendedor | R$ 7.090,10 |
| Conferente | R$ 3.545,05 |
| Imposto | R$ 20.617,22 |
| Antecipação | R$ 2.770,33 |
| Contribuição | R$ 44.756,18 |
| Recebimento após antecipação | R$ 203.401,87 |

O dashboard original usava R$ 4.617,22 de antecipação e R$ 42.909,29 de
contribuição. Não reproduzir esses valores ao aplicar DEC-005.

## CT-002 — Desconto de 15%

Repasses continuam R$ 9.225,00; venda R$ 218.481,40; preço antes do desconto
R$ 257.036,94. O preço antes do desconto muda junto com o gross-up.

## CT-003 — Pagamento integral

Entrada igual à venda, saldo e antecipação zero. No orçamento-base, contribuição
R$ 47.526,51. Zero parcelas é permitido apenas sem saldo.

## CT-004 — Dias e centavos

R$ 225/semana, sete dias, uma equipe: R$ 315. Duas equipes: R$ 630.
Rateio 10/10/5 dias: R$ 3.690, R$ 3.690, R$ 1.845.
Parcelas: R$ 15.390,74 + R$ 15.390,73 + R$ 15.390,73 = R$ 46.172,20.

## CT-005 — Mês e simulação

Histórico demonstrativo: R$ 129.000 em vendas e R$ 25.720 em contribuição.
Custos fixos R$ 80.000: falta R$ 54.280 de contribuição.
Orçamento-base em negociação não altera realizado. Se fechado no mesmo mês,
contribuição R$ 70.476,18 e falta R$ 9.523,82. Se fechado em outro mês, entra lá.

## CT-006 — Persistência e limites

Exportar, modificar a página e importar: recuperar todo o estado, inclusive
acentos, condições e seleção. JSON inválido, versões futuras, IDs duplicados,
datas impossíveis e referências quebradas devem preservar o estado atual.
Textos importados são dados, nunca HTML executável.

Validar no navegador: cadastros, projeto novo, edição, fechamento/reabertura,
download/importação reais, impressão sem dados internos e layout estreito.
Margem negativa deve ser informada sem política artificial de margem mínima.

## CT-007 — Composição e exemplo corrigido

Suíte: 2 sensores × R$ 60 + 2 fitas × R$ 108 + 2 fontes × R$ 68,40 +
5 perfis × R$ 58,50 = R$ 765,30.

Sala: 1 sensor + 1 fita + 1 fonte + 2 perfis = R$ 353,40. Quarto: um de cada =
R$ 294,90. Não contar o sensor do quarto novamente na sala.

| Resultado do exemplo novo | Esperado |
|---|---:|
| Custos dos itens | R$ 98.413,60 |
| Preço antes do desconto | R$ 257.565,25 |
| Venda | R$ 206.052,20 |
| Antecipação | R$ 2.763,13 |
| Contribuição | R$ 44.733,86 |

Adicionar um sensor à suíte aumenta o custo em R$ 60 e a venda em R$ 120,
com markup 2,5 e desconto 20%. Os componentes não aparecem como itens adicionais.
Duplicar a quantidade do item duplica a composição inteira, não os preços
unitários dos componentes. Quantidade zero exclui o custo daquele componente.

## CT-008 — Compatibilidade entre formatos

Carregar JSON dos HTMLs 0.1.0/0.1.1 (formatos 1/2): preservar todos os valores e
datas, inclusive venda fechada e iluminação manual de R$ 413,40. Somente no formato
1 acrescentar composição vazia, sem inferência pelo nome. Preservar as composições
do formato 2. Adicionar catálogo vazio e unidades não informadas, sem assumir
“unidade”, “metro” ou “barra”. Exportar no formato 3 e carregar novamente.

Em composição nova, rejeitar subtotal registrado divergente, quantidade negativa,
IDs duplicados, campos desconhecidos e listas excessivas. Uma importação inválida
não substitui o estado atual.
Arquivos são limitados a 5 MB; a exportação também deve respeitar esse limite para
não produzir um arquivo que o próprio protótipo não consiga carregar.

## CT-009 — Edição e proposta agrupada

Editar quantidade/custo, adicionar/remover componentes manuais ou do catálogo:
totais devem atualizar durante a edição. Cancelar preserva o projeto.
Aplicar grava tudo junto e recalcula a negociação. Retirar a composição mantém o
custo registrado até edição manual explícita. Vendas fechadas permitem somente
consulta.

A proposta e o PDF mostram os itens agrupados, sem sensores, custos unitários de
compra ou outros detalhes internos. Verificar editor e ações em largura de celular.

## CT-010 — Catálogo, cópias e preços

Cadastrar “Espelho sob medida”, categoria “Vidros”, unidade “m²”, custo R$ 250,50.
Buscar por descrição sem diferenciar caixa/acentos e filtrar por categoria.
Inserir duas unidades no orçamento com fornecedor e markup 2,5: custo R$ 501,
venda do item R$ 1.002 com desconto de 20%.

Alterar a referência para R$ 300,75 e outra unidade/descrição: o item anterior
deve manter seus dados. Em uma composição nova, incluir três unidades da
referência atual: custo R$ 902,25. Adicionar manualmente 2,5 unidades de acabamento
a R$ 4: total R$ 912,25. O fornecedor/markup permanece no item agrupado.

Editar e excluir a referência depois não altera nenhuma cópia, inclusive vendas
fechadas. Salvar/carregar JSON deve preservar catálogo, categorias, unidades e
todos os valores. Rejeitar custo negativo, unidade/categoria vazia, IDs duplicados
ou tentativa de composição recursiva no catálogo.

## CT-011 — Seleção e navegação

Buscar e clicar em “Usar item” deve funcionar no primeiro clique, sem perder a
ação ao sair do campo de busca. Enter na busca não deve aplicar a composição.
Selecionar um item para o orçamento deve permitir cancelar ou ajustar a cópia
antes de incluí-la. Os fluxos manuais permanecem disponíveis com catálogo vazio.
Verificar catálogo, seletor e editor em desktop e largura de celular.

## Evidência da entrega inicial — 30/11/2026

Os testes financeiros/JSON passaram no Node. No Chrome desktop headless em
Windows, com a rede desativada, foram exercitados os cadastros, edição, proteção
de exclusão de registros em uso, criação de ambiente/item, fechamento/reabertura,
download e importação reais de arquivos, rejeição de versão não suportada,
tratamento de texto importado como texto e botão de impressão.

Um PDF foi gerado com o CSS de impressão, sem os painéis internos. As cinco telas
foram verificadas em viewports de 1440, 768 e 390 pixels, sem overflow da página.
Os valores de referência dos cards cabem em uma linha na largura de telefone.
Não houve erros JavaScript ou requisições HTTP. Isso não equivale a teste em
telefone físico nem a validação de negócio pelo SME.

SHA-256 do HTML verificado:
`2dc6a6cba62a93b09ea4bb008e5790e443a799e2158f7189ec353cbe665aba0e`.
Esta evidência corresponde a esse arquivo, não a modificações futuras.

## Evidência do complemento da V1 — 30/11/2026

Os testes financeiros/JSON cobriram os valores originais, o exemplo corrigido,
quantidades de componente e de item, arredondamento e validação das composições.

No Chrome desktop headless em Windows, offline, foram exercitados criação,
edição, cancelamento, remoção, referência de iluminação, retorno a custo manual,
consulta de venda fechada e download/importação reais. Foi usado também um JSON
gerado pelo HTML 0.1.0 arquivado, cujo hash corresponde à evidência inicial:
propostas e vendas fechadas preservaram seus valores após a conversão.

O PDF gerado manteve a proposta agrupada, sem materiais internos. Houve rejeição
de composição inconsistente e de exportação acima de 5 MB sem descartar o estado,
e o texto importado de componente permaneceu inerte. Editor e ações foram
verificados em viewports de 1440, 768 e 390 pixels, sem overflow horizontal;
não houve erros JavaScript ou requisições HTTP. Não houve teste em telefone
físico nem validação deste complemento pelo SME.

SHA-256 do HTML verificado:
`400e746e29c14d0c92019f9abd8a7f069cbc5c628c1a9eb8331a2aa177b8cf4a`.

## Evidência do catálogo genérico da V1 — 30/11/2026

Os testes financeiros/JSON cobriram cópias independentes de nome, unidade e custo,
catálogo/unidades no round-trip e a migração dos formatos 1 e 2 sem inferência.
Os cálculos anteriores e o exemplo corrigido mantiveram seus resultados.

No Chrome desktop headless em Windows, offline, foram exercitados cadastro,
edição, exclusão, busca com acentos/caixa, filtro por categoria, uso direto no
orçamento e uso em composição com componente manual. Editar/excluir referências
preservou todos os registros dos projetos, incluindo vendas fechadas. Cancelar
uma seleção não criou item, e a inclusão manual funcionou com catálogo vazio.

Downloads e importações reais preservaram catálogo e cópias. Arquivos gerados
pelos HTMLs arquivados 0.1.0 e 0.1.1 foram convertidos sem alterar valores ou
composições. O PDF manteve as unidades dos itens e omitiu os detalhes internos.
Importação inválida preservou o estado atual; textos de catálogo permaneceram
inertes. Seletores e editor foram conferidos em viewports 1440, 768 e 390 pixels,
sem overflow horizontal da página ou do diálogo; tabelas têm rolagem própria.
Não houve erros JavaScript ou requisições HTTP. Não houve teste em telefone
físico nem validação deste complemento pelo SME.

SHA-256 do HTML verificado:
`b695d69bc34b18f63e8daba0cc59d0c1b771e53ca856e63701d30116df219b43`.
