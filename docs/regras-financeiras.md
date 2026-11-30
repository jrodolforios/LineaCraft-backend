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

## Convenções técnicas da V1

Dinheiro em centavos inteiros. Cada imposto/comissão/antecipação é arredondado ao
centavo. Rateios e parcelas distribuem o restante pelo maior resíduo, com desempate
pela ordem, conservando o total. Diferenças subcentavo do Excel são esperadas.

Preço total informado redistribui o valor comercial proporcionalmente aos preços
base, mantendo repasses. Se superar o preço base, a apresentação identifica
acréscimo; se for menor ou igual aos repasses, é inválido. Desconto de 100% é
incompatível com o divisor e não é aceito.

Custos reais, arrecadação fiscal e resultado contábil não são comprovados por uma
simulação. Essas convenções devem permanecer revisáveis com o uso pelo SME.
