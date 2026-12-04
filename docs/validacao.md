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

Carregar JSON dos formatos 1/2/3: preservar todos os valores e datas, inclusive
venda fechada, iluminação manual de R$ 413,40 e viagem manual de R$ 8.100.
Somente no formato 1 acrescentar composição de itens vazia, sem inferência pelo
nome. Preservar composições dos demais formatos. Somente em 1/2 adicionar catálogo
vazio e unidades não informadas. Em todos, adicionar viagem sem composição, sem
deduzir o detalhe pelo total. Exportar no formato 4 e carregar novamente.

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

## CT-012 — Entrada monetária brasileira

Preço negociado `210000` deve aparecer como `210.000,00` ao sair do campo;
entrada `155.000,00` deve permanecer assim. O JSON guarda respectivamente
21.000.000 e 15.500.000 centavos, sem formatação. Colar `R$ 210.000,45` e digitar
`155000.05` devem preservar os respectivos centavos ao salvar/carregar.

Catálogo, custos fixos, consumíveis, viagem, itens e componentes usam o mesmo
padrão. A composição continua atualizando seus totais durante a edição.
Rejeitar negativos, notação exponencial, agrupamento incorreto e mais de duas
casas decimais. Um campo monetário inválido não pode ser salvo nem substituir o
último valor válido do projeto. Cancelar uma edição de modal inválida deve
preservar o projeto e permitir salvar os dados atuais.

## CT-013 — Card e rodapé mensal

Com as quatro vendas fechadas do exemplo: total de vendas R$ 129.000,00 e
contribuição R$ 25.720,00. Mostrar esses valores no rodapé e margem ponderada
19,94%. Não contar a proposta em negociação.

Com custos fixos R$ 25.720,01, mostrar “Falta cobrir” de R$ 0,01.
Com R$ 25.720,00, mostrar “Ponto de equilíbrio” de R$ 0,00.
Com R$ 25.719,99, mostrar “Resultado estimado do mês” de R$ 0,01.
Com R$ 20.000,00, mostrar resultado estimado de R$ 5.720,00 e a ressalva de que
não é lucro líquido contábil. Um mês sem vendas permanece sem linhas fictícias.

## CT-014 — Arquivo de trabalho e retomada

Primeira abertura sem referência: modal obrigatório para criar/abrir JSON ou
escolher explicitamente modo manual. Cancelar o seletor não pode apagar dados.
Criar deve gravar o JSON inicial; abrir deve validar o conteúdo antes de adotá-lo.
Guardar somente a referência nativa no navegador, não usá-la como prova de
permissão permanente.

Editar um cadastro sem aplicar: arquivo inalterado. Aplicar e alterar preço/
entrada: gravar os snapshots em ordem, com centavos preservados e sem download
manual. Reabrir a página deve recuperar o conteúdo atual do arquivo. Quando a
permissão expirar, pedir retomada por uma ação explícita. Negar não deve substituir
o arquivo por dados de demonstração.

## CT-015 — Falhas, conflitos e cópias

Revogar permissão ou falhar a escrita: indicar pausa, manter edições na memória e
não repetir automaticamente. Reautorizar explicitamente pode tentar novamente.
Se o fechamento da escrita tiver resultado incerto, comparar o conteúdo antes
de qualquer nova tentativa; não fazer uma regravação cega.

Uma alteração externa ou de outra aba torna o snapshot anterior obsoleto. A
próxima escrita deve pausar sem sobrescrevê-la. A exportação de cópia preserva os
dados locais sem afirmar que o arquivo ativo foi salvo. “Salvar como” recupera o
trabalho em destino diferente. Abrir outro arquivo inválido preserva o ativo.

Falha ao guardar a referência em IndexedDB deve ser explícita, distinguindo-a de
falha ao gravar o JSON. Navegador sem API oferece modo manual, nunca um autosave
falso. O bloqueio entre abas não é uma transação contra programas externos: uma
alteração depois da conferência e antes do commit ainda pode ocorrer. Orientar a
não editar o JSON em paralelo e manter backups.

## CT-016 — Viagem diária e dia do retorno

Valores por pessoa: almoço R$ 30, jantar R$ 30, compensação R$ 24. Diária de hotel
R$ 90 apenas como dado deste cenário, não regra de preço.

| Período de trabalho | Almoço | Jantar | Compensação | Hotel | Total/pessoa |
|---|---:|---:|---:|---:|---:|
| 1 dia, sem pernoite | R$ 30 | R$ 0 | R$ 0 | R$ 0 | R$ 30 |
| 3 dias, 2 noites | R$ 90 | R$ 60 | R$ 72 | R$ 180 | R$ 402 |
| 5 dias, 4 noites | R$ 150 | R$ 120 | R$ 120 | R$ 360 | R$ 750 |

Três bate-voltas de uma pessoa, como três períodos de um dia, somam R$ 90, sem
hotel/compensação. Não os tratar como uma estadia de três dias. Dois períodos de
cinco dias com seis e quatro pessoas somam R$ 7.500, antes do transporte.

## CT-017 — Transporte e aplicação no projeto

300 km de ida/volta, 6,2 km/l e R$ 6,06/l resultam em R$ 293,23 para uma viagem;
duas viagens na mesma linha resultam em R$ 586,45, arredondando no total da linha.
Carro estimado em R$ 200 por viagem, duas viagens: R$ 400.

Caminhão de uma viagem + carro de duas + duas pessoas por três dias/duas noites,
usando CT-016, somam R$ 1.497,23. Ao aplicar no exemplo corrigido, o preço de venda
com desconto de 20% é R$ 199.449,43. Não somar novamente os R$ 8.100 anteriores.
Cancelar mantém o total e a composição anteriores. Retirar a composição mantém
seu último total como manual. Composição inconsistente não pode ser importada.

## CT-018 — Negociação integrada

Manter somente venda/contribuição nos cards superiores; sem rosca na negociação.
Ordem dos painéis: formação do preço/condições, parcelas/antecipação, impacto
mensal. O dashboard continua com seu gráfico.

No exemplo corrigido, total direto R$ 107.638,60 e preço-base R$ 257.565,25. A soma
das linhas por fornecedor/despesa deve conservar esses valores, inclusive
centavos do rateio e arredondamento por item. Com markup da fábrica alterado de
2,5 para 3, venda R$ 236.852,20. Restaurando markup e mudando desconto para 15%,
venda R$ 218.353,90 e fator protegido de 85%, sem campo independente para editá-lo.

Editar markup e clicar na entrada deve funcionar no primeiro clique: não
reconstruir o controle no blur. Taxas/condições atualizam tabelas, cards, parcelas
e impacto mensal. Entrada maior que a venda deve mostrar erro e retirar resultados
obsoletos. Margem negativa continua sem bloqueio por mínimo.

## CT-019 — Persistência, preparação e proposta

Formatos 1/2/3 reais das versões arquivadas devem carregar, inclusive vendas
fechadas, sem reprecificar viagem ou inventar seus componentes. Novos JSONs no
formato 4 guardam transportes, períodos e taxas. Autosave deve gravar e retomar
esse detalhe junto com os índices editados na negociação.

O botão de parametrização leva à tela existente de projetos; não há etapa nova.
Vendas fechadas não permitem edição de custos/taxas/diárias sem reabertura.
A proposta/PDF permanece agrupada por ambiente, sem exibir pessoas, veículos,
diárias ou custos internos da viagem. Verificar os novos painéis em larguras de
desktop, tablet e telefone, com rolagem própria nas tabelas quando necessário.

## CT-020 — Apresentação sem sobreposição

Os dois cards de venda/contribuição permanecem no topo do documento, mas não
acompanham a rolagem: ao passar por eles, devem sair da área visível e não
encobrir tabelas. A tabela direta tem quatro colunas (fornecedor/despesa, custo,
índice e preço-base), sem “Participação”, “do custo” ou “do preço”.

Preservar taxas e percentual efetivo das despesas sobre a venda, margem e
resultados. Comparar a altura da tabela/linhas com a 0.1.5 no mesmo viewport e
dados. Menor espaçamento não pode depender de reduzir o zoom ou a fonte dos
valores, nem tornar os campos inutilizáveis no telefone.

## CT-021 — Antecipação explícita junto à entrada

Mostrar um único controle de ativação junto à entrada, sem duplicação com o
painel abaixo. Exibir estado e o custo efetivamente deduzido da contribuição.
Taxa/data permanecem acessíveis em parcelas, com link direto.

No exemplo corrigido, antecipação a 3% em 30/60/90 dias:

| Entrada | Custo de antecipação | Contribuição |
|---|---:|---:|
| Zero | R$ 12.363,13 | R$ 35.133,86 |
| R$ 160.000,00 | R$ 2.763,13 | R$ 44.733,86 |
| Total de R$ 206.052,20 | R$ 0 | R$ 47.496,99 |

Com antecipação desativada, contribuição R$ 47.496,99 com ou sem entrada; mostrar
que somente o saldo muda. Com antecipação ativada mas taxa zero, pagamento
integral, vencimentos sem dias futuros ou custo arredondado a zero, identificar
o motivo específico. Condições inconsistentes mostram custo indisponível, não
zero. Projetos novos continuam sem ativação automática.

Digitar sem confirmar não aplica o campo; no Chrome, Enter, Tab ou clique fora
confirmam e atualizam cards, tabelas, custo junto à entrada e impacto mensal.
O controle não pode perder foco ao atualizar a explicação. Um JSON da 0.1.5
deve ser exportado novamente sem mudança de dados; o autosave deve preservar e
retomar estado da antecipação/entrada. Vendas fechadas continuam somente leitura.

## CT-022 — Reajuste futuro e preservação

No exemplo corrigido, itens da fábrica totalizam R$ 77.000. Reajuste anunciado de
5%, último dia de envio 10/01/2027: envio nessa data não aplica; envio em
11/01/2027 projeta R$ 3.850 adicionais. Custo dos itens total projetado
R$ 102.263,60, sem afetar iluminação, outros fornecedores, viagem ou consumíveis.

Guardar premissas não altera a negociação. Aplicar somente custo previsto mantém
venda R$ 206.052,20 e diminui a contribuição pelo aumento do custo. O item de
marcenaria de R$ 20.000 continua registrado com esse custo original, embora o
cenário use R$ 21.000. Editar depois a premissa de 5% para 10% não altera a cópia
de 5% aplicada. Não compor aumentos repetidamente.

## CT-023 — Meta de contribuição antes do desconto

Calcular preço sem desconto considerando reajuste, custos e despesas atuais.
Resultado deve ter margem de pelo menos 33%, com diferença inferior a 0,001
ponto percentual no exemplo normal. Recalcular a margem pelo motor, não somente
verificar uma fórmula intermediária.

Com marcenaria de R$ 31.922,40, aumento de 5% e sem despesas adicionais, custo
projetado R$ 33.518,52 e preço para a meta R$ 50.027,65. Esse cenário não equivale
ao preço R$ 83.796,30 da planilha, que preservava multiplicador 2,5, não meta de
33% de contribuição.

Aplicar a sugestão guarda base sem desconto/cenário, preserva índices e custos de
origem e permite desconto comercial abaixo de 33%. Com taxa, RT e antecipação,
verificar a meta nas condições informadas. Não aplicar sugestão obsoleta após
alterar pagamento. Taxas inviáveis devem produzir erro explícito sem preço
substituto. Entrada mínima pode obrigar margem acima da meta; mostrar a razão.

## CT-024 — Previsão de vendas adicionais

Histórico: vendas R$ 129.000, contribuição R$ 25.720 e fixos R$ 80.000.
Margem ponderada 19,937984496%; contribuição faltante R$ 54.280; previsão de
vendas adicionais R$ 272.244,17. Não usar 33% nem média simples das margens.
Mostrar zero se fixos cobertos e “Sem previsão disponível” sem margem positiva.

## CT-025 — Compatibilidade e adoção

JSONs dos formatos 1–4 devem preservar valores anteriores. Acrescentar cenários
vazios, base sugerida zero e tipo de fornecedor não informado, sem reconhecer
marcenaria pelo nome ou ID. Não alterar a viagem composta do formato 4 nem
reprecificar vendas fechadas.

O formato 5 guarda premissas em edição e cópia aplicada separadamente. Validar
marcenaria, datas, percentuais e preço-base. Aplicação é somente para propostas
abertas. Confirmar no navegador autosave/retomada das premissas e desconto,
consultas em venda fechada sem ações financeiras e PDF sem parâmetros internos.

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

## Evidência dos ajustes visuais do SME — 01/12/2026

Os testes financeiros/JSON cobriram valores monetários agrupados e sem
agrupamento, centavos, separadores inválidos e resultados mensais de um centavo
abaixo, iguais ou acima dos custos fixos. Os cálculos anteriores permaneceram
com seus resultados.

No Chrome desktop headless em Windows, offline, preço `210.000,00` e entrada
`155.000,00` foram editados e exportados com os centavos corretos. Colagem com
prefixo de moeda, decimais não agrupados e download/importação reais preservaram
valores fracionários. Campos inválidos foram sinalizados e impediram exportação.
Custos dos itens, viagem, componentes, catálogo, custos fixos e padrões também
foram exercitados; cancelar um modal inválido não bloqueou o salvamento.

Um JSON gerado pelo HTML 0.1.2 arquivado foi carregado e exportado sem alterar
nenhum campo. O rodapé somou R$ 129.000 em vendas e R$ 25.720 em contribuição,
com margem ponderada de 19,94%. Os três estados do card mensal e um mês vazio
foram conferidos. Viewports de 1440, 768 e 390 pixels mantiveram valores e totais
sem overflow horizontal da página, e o PDF preservou os preços/entrada da
proposta. Não houve erros JavaScript ou requisições HTTP. Não houve teste em
telefone físico nem publicação na web.

SHA-256 do HTML verificado:
`8afca86067b57e18a8da5e6a684aafbe331532a84638fda6b1ee2582c30d97a6`.

## Evidência do arquivo de trabalho automático — 01/12/2026

Os testes de gravação cobriram serialização de snapshots, falha de permissão,
alterações externas, disputa entre escritores, limite UTF-8 e confirmação perdida
no fechamento. Nenhuma falha pode afirmar que um snapshot foi salvo ou disparar
uma sobrescrita cega.

No Chrome desktop headless em Windows, foram usados arquivos reais do sistema de
arquivos privado do navegador (OPFS), streams de escrita, IndexedDB com clonagem de
handles, reload e Web Locks entre duas abas. A página foi servida por um helper
temporário em localhost, encerrado ao final. O seletor nativo do sistema
operacional e as respostas de permissão foram substituídos no cenário
automatizado. Portanto, essa evidência não comprova o diálogo de escolha ou as
políticas de acesso de uma pasta real do usuário: Q-016 permanece aberta.

Foram exercitados criação inicial, cancelamento de seletor, restauração,
permissão negada/renovada, alterações sucessivas, rascunho cancelado e recuperação
em outro arquivo. Falha de escrita pausou novas tentativas; mudança externa e
outra aba não foram sobrescritas. “Salvar como” recusou o próprio arquivo ativo.
Exportar backup preservou a memória sem ocultar o conflito. Um JSON futuro não
substituiu o trabalho, e falha no armazenamento da referência foi distinguida de
falha na gravação. Modo manual funcionou com as APIs de seleção indisponíveis.

Modal e ações foram conferidos em viewports de 1440 e 390 pixels, sem overflow
horizontal. Não houve erros JavaScript ou requisições para serviços externos.
Não houve teste em telefone físico, seleção nativa de arquivo no computador do
usuário ou publicação web.

SHA-256 do HTML verificado:
`ebbd6229e3c881670d33707946b2ba507eb395ad1be268f928887077ab7ee4b8`.

## Evidência da publicação web — 01/12/2026

Site: <https://jrodolforios.github.io/LineaCraft-backend/>.
O [deploy](https://github.com/jrodolforios/LineaCraft-backend/actions/runs/46633341128)
do commit `e99a1f03ede53781040cac90975dd9c4657e1e37` concluiu com sucesso,
incluindo os cenários financeiros/JSON. O repositório foi tornado público por
autorização do usuário; os documentos continuam fora do artefato do site, mas são
acessíveis no próprio GitHub.

O artefato publicado contém somente `index.html`, sem links simbólicos. O HTML
obtido por HTTPS corresponde byte a byte ao arquivo do commit; a diferença para
o hash local acima é somente a normalização CRLF/LF pelo Git. SHA-256 publicado:
`c9a98173a10aa4a70d2ac4a95c6efbf3f8de4f3427a7d6205c7ac95266ffb54c`.
Rotas de documentação e testes verificadas retornaram HTTP 404.

No navegador, o endereço público carregou a versão 0.1.4, em contexto seguro,
com o modal de arquivo de trabalho e APIs de seleção disponíveis, sem scripts ou
assets externos. Isso não valida a seleção/permissão nativa de um arquivo do
usuário: Q-016 permanece aberta. Nenhum JSON de trabalho foi enviado ao site.

## Evidência do Controle da venda e viagens — 01/12/2026

Os cenários financeiros/JSON cobriram bate-volta, três/cinco dias com estadia,
compensação no retorno, pessoas variáveis, transportes calculados/estimados,
arredondamento por veículo e agregação de preços sem alterar o arredondamento por
item. Os resultados anteriores foram preservados.

No Chrome desktop headless em Windows, foram exercitados os controles integrados,
atualização de markups/taxas/pagamento sem perder o próximo clique, estados
inválidos sem resultados obsoletos e recuperação ao trocar o modo comercial.
O editor de viagem calculou R$ 1.497,23 no cenário de CT-017, guardou o detalhe
somente ao aplicar e permitiu voltar ao total manual sem alterar seu valor.
Composição inconsistente foi rejeitada; venda fechada permitiu somente consulta.

Arquivos reais gerados pelos HTMLs arquivados dos formatos 1/2/3 carregaram
vendas fechadas sem reprecificar nem inferir composição de viagem. Downloads e
importações reais preservaram o formato 4. A proposta/PDF omitiu os dados internos
da viagem, e uma condição de contribuição negativa pôde ser fechada normalmente.
Negociação/editor foram verificados em viewports 1440, 768 e 390 pixels, sem
overflow horizontal da página ou do diálogo; tabelas têm rolagem própria.

O autosave gravou e retomou a viagem e o markup usando arquivos reais OPFS,
IndexedDB e recarregamento no navegador, com seletor nativo substituído. O helper
HTTP ficou restrito a localhost e foi encerrado ao final. Não houve erros
JavaScript ou requisições para serviços externos. Não houve teste em telefone
físico, validação do seletor nativo do sistema (Q-016) ou publicação desta versão.

SHA-256 do HTML verificado:
`8f8f0116ba428c4631633440041e583281b98d00d5740efafe8bb86866ed4f56`.

## Evidência da clareza e densidade da negociação — 02/12/2026

Os cenários financeiros/JSON existentes passaram sem mudança das fórmulas ou do
formato 4. No Chrome desktop headless em Windows, os mesmos dados foram
comparados com o HTML do commit `d37df2b81b5228d2927f35dd583a315291b5a97f`.
Em viewport 1440 × 1100, a tabela direta passou de 473 para 390,5 pixels de altura
(cerca de 17% menor); a média das linhas de fornecedor passou de 57 para 45 pixels.
A fonte dos valores permaneceu 12 pixels e os campos de índice, 32 pixels de
altura. Em largura de telefone, os campos têm pelo menos 40 pixels.

Os cards permaneceram visíveis no início do documento e saíram da área visível
ao rolar. Somente a coluna de participação direta foi removida; taxas, margem,
valores e controles continuaram funcionando. A seleção de antecipação ficou
única junto à entrada, sem perder foco ao atualizar estado/custo. Foram
exercitados custo positivo, desativação, taxa zero, pagamento integral, ausência
de dias futuros, arredondamento a zero e condições inválidas.

Um JSON gerado pela 0.1.5 foi importado/exportado sem alteração de nenhum campo.
Projetos novos continuaram sem antecipação ativa, mesmo com taxa de referência
preenchida. Vendas fechadas continuaram somente leitura. Autosave e retomada
preservaram a seleção e os centavos da entrada usando arquivos reais OPFS e
IndexedDB, com o seletor nativo substituído. O helper HTTP ficou em localhost e
foi encerrado ao final.

Foram conferidas larguras 1440, 1366, 1024, 768 e 390 pixels, sem overflow
horizontal da página; tabelas mantêm rolagem própria. Não houve erros JavaScript
ou requisições para serviços externos. Não houve teste em telefone físico,
confirmação da causa do caso específico do SME (Q-020), análise da nova planilha
ou publicação desta versão.

SHA-256 do HTML verificado:
`58563f770a90bc106d434a41230b219b02c0cd6e098985db789f798da213667a`.

## Evidência do complemento de venda futura — 04/12/2026

Os testes financeiros/JSON verificaram limite de envio inclusivo, reajuste
somente da marcenaria, cópia de premissas, ausência de aumento composto,
preservação de custos originais, sugestão com margem de pelo menos 33% antes do
desconto e margem resultante menor após desconto. Foram usados cenários com e
sem RT/antecipação e parcelas com arredondamentos. Meta impossível e previsão
fora do intervalo monetário foram explicitamente rejeitadas.

No Chrome desktop headless em Windows, foram exercitados classificação de
fornecedores, referências para novas inclusões, armazenamento de premissas sem
reprecificação, aplicação do custo mantendo o preço, adoção de base sugerida e
invalidação de sugestão após alteração de pagamento. A sugestão foi conferida
pelo cálculo completo: pelo menos 33%, com diferença inferior a 0,001 ponto
percentual no cenário normal. Aplicar/remover não sobrescreveu o custo unitário
original; editar as premissas não mudou a cópia já aplicada.

Downloads/importações reais preservaram formato 5, premissas e base sugerida.
Um JSON do HTML 0.1.6/commit `a5f43ab9ec8d1efbbe4eb0c28b694742f0d5b8cd`
carregou venda fechada sem reprecificação, com tipo de fornecedor não informado.
O Dashboard mostrou R$ 272.244,17 de vendas adicionais no histórico e previsão
indisponível em mês vazio. Metas inviáveis mostraram erro, e vendas fechadas
ficaram sem controles de reprecificação.

O PDF manteve os detalhes de reajuste internos. Larguras 1440, 768 e 390 pixels
foram conferidas sem overflow horizontal da página, com rolagem própria nas
tabelas. Autosave/retomada preservaram cenário, desconto, base e custos de origem
usando arquivos reais OPFS e IndexedDB, com seletor nativo substituído. O helper
HTTP ficou em localhost e foi encerrado ao final. Não houve erros JavaScript ou
requisições externas. Não houve teste em telefone físico, validação end-to-end
pelo SME, commit/push ou publicação desta versão.

SHA-256 do HTML verificado:
`308b231e5b219038c74727c75256e3394e3ae8cb5965983a21919806abcc84e3`.
