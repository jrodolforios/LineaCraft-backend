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

Antecipar é uma escolha explícita do projeto, inicialmente desativada em projetos
novos. Ter uma taxa de referência preenchida não ativa a antecipação. Com venda
e demais custos iguais, mudar a entrada só altera a contribuição quando altera
um custo financeiro efetivamente calculado. Sem antecipação, com taxa zero,
pagamento integral ou ausência de dias futuros, não inventar um custo para
forçar variação da margem.

O esclarecimento de 02/12/2026 (DEC-022) muda somente a apresentação: estado e
custo aparecem junto à entrada, distinguindo zero válido de resultado
indisponível. A causa do relato específico do SME permanece não confirmada.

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

## RN-013 — Transporte da viagem

Origem: SME, respostas encaminhadas em 01/12/2026 (DEC-020). Despesas estimadas de
carro entram no total; não repetir a omissão das linhas na soma da planilha.
Quando houver cálculo de combustível, usar o valor calculado, sem substituir
automaticamente por um arredondamento comercial.

`combustível = distância de ida e volta / km por litro × preço por litro × viagens`

Uma linha de transporte usa combustível calculado OU uma estimativa de custo por
viagem multiplicada pela quantidade, não ambos. A seleção de modo é explícita.
Somar todas as linhas; os R$ 200 de carro em duas viagens resultam em R$ 400.
Arredondar o combustível ao centavo no total de cada linha/veículo, após considerar
as viagens. A distância já inclui ida e volta, sem duplicá-la.
O modo calculado exige distância, rendimento e preço positivos. Para um
transporte sem custo, registrar uma estimativa explícita de zero, em vez de
interpretar dados ainda não preenchidos como um cálculo concluído.

## RN-014 — Alimentação, hotel e compensação

Origem: SME, respostas de 01/12/2026, incluindo confirmação do dia de retorno
(DEC-020). As referências são R$ 30 por almoço, R$ 30 por jantar e R$ 24 por dia
de compensação por pessoa; valores editáveis conforme a realidade do projeto.
Diária de hotel é informada por pessoa/noite e inclui café da manhã.

Em um período contínuo de `D` dias de trabalho, `P` pessoas e `N = D − 1` noites:

- Almoço: `P × D × valor do almoço`.
- Jantar: `P × N × valor do jantar`.
- Hotel: `P × N × diária de hotel`.
- Compensação: zero se `D = 1`; com pernoite, `P × D × valor da compensação`,
  incluindo o dia trabalhado da volta.

Três dias com duas noites pagam R$ 72 de compensação por pessoa; cinco dias com
quatro noites pagam R$ 120. Um bate-volta de um dia paga somente almoço. Não
reintroduzir o jantar no dia da volta pela antiga média semanal da planilha.

Cada bloco informa pessoas e dias; estes podem variar entre períodos. Bate-voltas
sucessivos são períodos separados, não uma estadia contínua. O custo da viagem é
a soma dos transportes e desses períodos; não inclui novamente os consumíveis,
que continuam em RN-004. O total segue as regras de proteção/rateio existentes.

## RN-015 — Projeção da formação do preço

A tabela integrada reúne custos e preços-base dos itens por fornecedor,
preservando o arredondamento por item e os índices guardados no projeto. Não
recalcular o grupo a partir de um custo total já arredondado de outra maneira.
Viagem e consumíveis são linhas próprias, com o fator automático de proteção.
Seus preços-base rateiam os centavos para conservar a soma do preço-base global.

Na 0.1.6 a coluna de participação “do custo”/“do preço” dos custos diretos foi
retirada da apresentação por DEC-021. Isso não altera custos, preços ou rateios.
Custos sobre a venda continuam mostrando a taxa nominal e o percentual efetivo
sobre a venda negociada, sem confundi-los. As bases de RT/comissões permanecem
RN-005/006.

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

O complemento continua no protótipo V1 (arquivo HTML 0.1.7), usando formato JSON 5.
O importador também aceita os formatos 1, 2, 3 e 4: valida primeiro e preserva custos,
preços, índices, condições, datas e composições existentes. Adiciona composição de
viagem nula, sem alterar o total manual. Somente nos formatos 1/2 adiciona catálogo
vazio e unidades não informadas; somente o formato 1 recebe composições de itens
vazias. Não deduz componentes pelo nome nem corrige valores antigos. Os novos
JSONs exigem o HTML atualizado.
Fornecedores antigos recebem tipo não informado e cenários/base sugerida vazios;
nenhum reajuste ou padrão novo altera valores anteriores.

O salvamento automático não altera as regras financeiras ou os centavos do
arquivo: grava o estado aplicado no JSON escolhido. Rascunhos de formulários e
entradas inválidas não se tornam valores financeiros persistidos.

## RN-016 — Reajuste futuro da marcenaria

Origem: SME e escolhas do usuário em 04/12/2026 (DEC-023/024). O fornecedor
informa uma data limite para enviar pedidos sem aumento; o envio posterior
incorre no aumento. Usar o último dia sem aumento no campo de prazo: igualdade
ainda não aplica. Não confundir envio do pedido com entrega ao cliente.

Não há percentual universal. O gestor informa um reajuste anunciado ou uma
estimativa. Na estimativa, o percentual é hipótese para a compra futura e não
uma data/garantia da fábrica. Somente itens do fornecedor classificado
explicitamente como marcenaria são afetados. Não reajustar outros fornecedores,
viagem, consumíveis ou catálogo.

`custo previsto = custo unitário registrado × quantidade × (1 + reajuste)`

Arredondar por item ao centavo. Sempre calcular a partir do registro original,
nunca sobre custo já projetado. Premissas em edição e premissas aplicadas são
separadas. Guardar não aplica; aplicar copia. Editar percentuais/datas depois não
atualiza a cópia aplicada. Comparar contribuição mantendo o preço atual antes de
optar por adotar um custo previsto. Não aplicar a vendas fechadas automaticamente.

## RN-017 — Markups de referência

Para novas inclusões/projetos, referências editáveis de 2,8 na marcenaria e 2,0
nos demais. Não garantem contribuição de 33%. Índices anteriores são preservados,
inclusive no exemplo demonstrativo; usar padrões atuais exige ação explícita.
Não classificar fornecedores antigos pelo nome, ID ou presença de uma categoria.

## RN-018 — Base sugerida para 33% antes do desconto

Usar o motor financeiro com custo previsto adotável, desconto zero e condições de
pagamento atuais. A sugestão inclui imposto, RT, vendedor, conferente e custo de
antecipação conforme bases existentes. Procurar preço em centavos e confirmar
que a margem calculada é pelo menos 33%; arredondamentos podem exceder a meta.
Se a entrada impuser um preço mínimo superior, explicar a margem maior.

Não há solução quando as taxas/prazos consomem a margem disponível ou o preço
necessário excede o limite. Não retornar zero ou preço com aparência de sucesso.
Sem parcelas, aumento de preço exige ajustar entrada/parcelamento.

Aplicação explícita guarda a base sem desconto e a cópia do cenário, sem trocar
markups ou custos de origem. Na negociação usando a base sugerida:

`preço dos itens antes do desconto = base sugerida − repasses protegidos`

`venda negociada = preço dos itens × (1 − desconto) + repasses`

Distribuir preços dos itens proporcionalmente às referências por fornecedor,
conservando centavos. Viagem/consumíveis continuam compensados antes do desconto
pela regra de gross-up, então o preço-base exibido com desconto pode ser maior
que a base guardada no cenário sem desconto. Explicitar ambos.

A meta não é margem mínima e não é garantida depois de desconto, alteração de
entrada/taxas ou mudança de custos. Não recalibrar silenciosamente; solicitar e
aplicar nova sugestão. O preço informado manualmente continua sendo o preço final.

## RN-019 — Vendas adicionais estimadas

`previsão de vendas restantes = contribuição faltante / margem ponderada realizada`

Margem realizada = contribuição total / vendas totais das vendas fechadas do mês.
Arredondar o valor previsto para cima ao centavo. Supor a mesma margem nas próximas
vendas, não média simples dos percentuais ou meta fixa de 33%. Se custos já
cobertos, previsão zero; sem margem positiva, previsão indisponível. Propostas
não entram no realizado. A previsão não altera valores ou históricos de vendas.
Se o resultado exceder o intervalo monetário suportado, indicar esse motivo em
vez de exibir um valor sem precisão.
