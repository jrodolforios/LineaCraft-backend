# Regras financeiras

Origem: fórmulas da planilha fornecida, conferidas em 30/11/2026, e respostas do
SME encaminhadas pelo usuário no mesmo dia. As regras abaixo foram confirmadas,
salvo as convenções técnicas explicitamente identificadas.

## RN-001 — Custos fixos

Retirada do sócio e empréstimos entram. Cada gestor preenche as despesas conforme
sua realidade. O total é o valor mensal a cobrir por contribuição.

## RN-002 — Markup por fornecedor

Preço base do item = custo unitário × quantidade × markup do fornecedor.
O índice é editável; 2,5 é apenas o exemplo. Cada projeto guarda seus índices:
alterar o padrão do cadastro não altera silenciosamente vendas anteriores.

## RN-003 — Viagem e consumíveis protegidos

Desconto abrange todos os itens. Viagem e consumíveis são ajustados antes de
aplicá-lo, para não reduzir o valor recuperado desses gastos:

`repasse antes do desconto = custo protegido / (1 − desconto)`

Desconto de 20% usa divisor 0,80; 15% usa 0,85. O custo final protegido é o mesmo.
Consumíveis não são salários: são parafusos, cola e outros materiais de montagem.

## RN-004 — Equipes, dias e rateio

Equipe do exemplo = dois montadores. O SME aceitou estimativa proporcional:

`consumíveis = valor semanal / 5 × dias de trabalho × número de equipes`

Dias são por equipe, não por pessoa. Viagem e consumíveis são rateados entre
ambientes na proporção dos dias. Na proposta, o rateio é incorporado ao primeiro
item de cada ambiente, seguindo o arranjo observado na planilha.

## RN-005 — Comissão do especificador (RT)

RT é a comissão de quem especifica o projeto, por exemplo a arquiteta.

`base RT = venda após desconto − viagem − consumíveis`

`RT = base RT × percentual RT`

## RN-006 — Vendedor e conferente

Ambas as comissões usam a mesma base, excluindo repasses e também a RT:

`base comissões = venda após desconto − viagem − consumíveis − RT`

Cada comissão = base comissões × seu percentual; não deduzir uma da outra.

## RN-007 — Imposto

O percentual informado pelo gestor incide sobre a venda total após desconto,
incluindo repasses, sem deduzir RT ou comissões. Não há apuração fiscal automática.

## RN-008 — Antecipação

Decisão do usuário: modelo simples da aba de cheques, taxa mensal editável,
proporcional aos dias, com base de 30 dias.

`custo da parcela = valor × taxa mensal × dias futuros / 30`

Na V1, parcelas vencidas têm zero dias futuros. Uma taxa que consumiria mais que
a parcela é erro explícito. Entrada não é antecipada. Intervalos entre parcelas
são em dias; 30 dias não equivale a um mês de calendário.

## RN-009 — Contribuição e equilíbrio

Contribuição = venda − custos dos itens − viagem − consumíveis − RT − comissão do
vendedor − comissão do conferente − imposto − custo de antecipação.

Margem = contribuição / venda. Não existe margem mínima: valor negativo é
apresentado como risco, não bloqueado por política comercial.

No mês, somar apenas vendas fechadas na competência de fechamento. A margem
ponderada é contribuição total / vendas totais, não média simples das margens.
Ponto de equilíbrio = custos fixos / margem positiva. Sem margem positiva, não
exibir um faturamento de equilíbrio finito. Simulações não alteram o realizado.

## RN-010 — Composição de iluminação

Origem: composição observada na planilha, necessidade reafirmada pelo SME e
inclusão autorizada pelo usuário em 30/11/2026 (DEC-013).

`subtotal do componente = quantidade × custo unitário do componente`

`custo unitário do item = soma dos subtotais dos componentes`

A quantidade do item multiplica a composição inteira. O markup do fornecedor e
o desconto comercial são aplicados ao item, uma única vez, pelas regras já
existentes. Componentes não são lançamentos adicionais nem custos duplicados.
O detalhamento é interno; a proposta apresenta somente o item agrupado, como
“Iluminação”.

Quantidades fracionárias e zero são permitidas nos componentes. Cada subtotal é
arredondado ao centavo antes da soma. Enquanto existir composição, o custo
unitário do item é calculado e não pode divergir da soma registrada.

No exemplo corrigido: suíte R$ 765,30; sala R$ 353,40; quarto R$ 294,90.
O sensor do quarto não entra no cálculo da sala. Valores de referência são
editáveis, não uma tabela obrigatória de preços.

## RN-011 — Custos de referência do catálogo

Origem: generalização proposta e autorizada pelo usuário para a V1 em 30/11/2026
(DEC-014). O catálogo contém descrição, categoria, unidade e custo unitário.

Ao selecionar um item, copiar nome, unidade e custo para o orçamento ou
componente. As quantidades são informadas no projeto. Não há consulta ao preço do
catálogo durante o cálculo de vendas, nem atualização retroativa por edição ou
exclusão do cadastro. Novas inclusões usam a referência atual; a cópia pode ser
editada sem alterar a referência.

Unidade é um rótulo explícito para o custo e a quantidade; não converter entre
metro, barra, unidade ou pacote. Categoria é organizacional e não altera impostos
ou markup. Fornecedor e seu índice continuam definidos no item do orçamento,
mesmo quando seus componentes foram copiados de referências diferentes.

## RN-012 — Resultado estimado do mês e totais

Origem: retorno do SME encaminhado em 01/12/2026 e rótulo positivo escolhido pelo
usuário no mesmo dia (DEC-015/016).

`resultado estimado = contribuição das vendas fechadas no mês − custos fixos informados`

Resultado negativo: mostrar “Falta cobrir” e seu valor absoluto. Exatamente zero:
“Ponto de equilíbrio”. Resultado positivo: “Resultado estimado do mês” e a
diferença positiva, esclarecendo que não é lucro líquido contábil. Não alterar as
despesas admitidas, que incluem retirada do sócio e empréstimos.

O rodapé “Total do mês” soma as vendas e contribuições dos mesmos projetos da
tabela, sem incluir propostas ou vendas de outro mês. A margem total é ponderada
pelos valores vendidos (RN-009), não uma média simples dos percentuais.

## Convenções técnicas da V1

Dinheiro em centavos inteiros. Cada imposto/comissão/antecipação é arredondado ao
centavo. Rateios e parcelas distribuem o restante pelo maior resíduo, com desempate
pela ordem, conservando o total. Diferenças subcentavo do Excel são esperadas.

Campos monetários usam agrupamento brasileiro e duas casas (`210.000,00`).
Digitação sem agrupamento (`210000`, `210000,50`) e decimal não agrupado com
ponto (`210000.50`) são aceitos; `210.000` significa duzentos e dez mil reais.
O formato com vírgula e mais de duas casas ou agrupamento incorreto é rejeitado,
sem arredondar silenciosamente nem remover separadores arbitrários. Converter
diretamente as partes inteira/fracionária para centavos. A exibição não modifica
o formato numérico do JSON nem as regras de arredondamento dos cálculos.

Preço total informado redistribui o valor comercial proporcionalmente aos preços
base, mantendo repasses. Se superar o preço base, a apresentação identifica
acréscimo; se for menor ou igual aos repasses, é inválido. Desconto de 100% é
incompatível com o divisor e não é aceito.

Custos reais, arrecadação fiscal e resultado contábil não são comprovados por uma
simulação. Essas convenções devem permanecer revisáveis com o uso pelo SME.

O complemento continua no protótipo V1 (arquivo HTML 0.1.4), usando formato JSON 3.
O importador também aceita os formatos 1 e 2: valida primeiro e preserva custos,
preços, índices, condições, datas e composições existentes. Adiciona catálogo vazio
e unidades não informadas; somente o formato 1 recebe composições vazias. Não
deduz componentes pelo nome nem corrige valores antigos. Os novos JSONs exigem o
HTML atualizado; os HTMLs 0.1.0 e 0.1.1 não os abrem.

O salvamento automático não altera as regras financeiras ou os centavos do
arquivo: grava o estado aplicado no JSON escolhido. Rascunhos de formulários e
entradas inválidas não se tornam valores financeiros persistidos.
