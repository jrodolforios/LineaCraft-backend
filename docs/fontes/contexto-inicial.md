# Contexto de origem

Fonte: planilha com seis abas e cinco mensagens de áudio de 28/11/2026,
fornecidas pelo usuário em 30/11/2026. Resumo consolidado; arquivos originais,
transcrições literais e identidades pessoais permanecem fora do Git.

## Mensagens

- 17:26:41: entender o impacto de cada venda no equilíbrio e negociar conforme
  a realidade do mês.
- 17:29:01: custos fixos, custos diretos, custos sobre a venda e contribuição.
- 17:29:45: separar preenchimento de apresentação.
- 17:31:46: antecipação de cheques e uma planilha de calendário de pedidos.
- 17:32:40: começar com parte da solução, conhecer as demais planilhas e
  priorizar para evitar retrabalho.

Transcrição automática local; um vocativo incerto não foi usado como informação.

## Planilha

Abas: custos fixos, viagem, custos detalhados, dashboard, apresentação ao cliente,
simulação de antecipação. Uma planilha retrata uma operação, não todas as empresas.

Fórmulas conferidas: dashboard E9/E10 = 1 − desconto; G9/G10 = custo/divisor;
D15 = (venda − repasses) × RT; D16/D17 deduzem também RT; D18 aplica imposto
sobre venda. Custos detalhados I3/I9/I14 rateiam dias por total de dias.
O dashboard e a aba de cheques divergem na antecipação; DEC-005 resolve a opção
para a V1. Há células estáticas; não copiar limitações como requisitos.

Respostas do SME confirmaram a natureza dos consumíveis, a proteção de repasses,
as bases de comissão, imposto, despesas por gestor, ausência de margem mínima,
validade e prazos comerciais. Detalhes admitidos estão em RN e DEC.

## Complemento da iluminação — 30/11/2026

No primeiro retorno de uso, o SME pediu a composição por material da aba de custos
detalhados. A primeira V1 havia levado somente os custos agregados. O usuário
autorizou completar esse fluxo ainda na V1.

A conferência de F10 revelou `SUM(R9:R14)`: o intervalo da sala inclui R14,
sensor do quarto, produzindo R$ 413,40 em vez dos R$ 353,40 dos seus componentes.
DEC-013 autoriza a correção somente no exemplo novo, sem alterar JSONs existentes.

## Generalização do cadastro — 30/11/2026

Após o complemento de iluminação, o usuário propôs um cadastro reutilizável de
itens e depois sua generalização para outros materiais. O recorte confirmado
inclui categoria, unidade e custo de referência, com uso direto ou em composição,
sem estoque ou regras financeiras genéricas. DEC-014 registra essa decisão do
usuário; não atribuir a ele ou ao SME aprovação de um catálogo de produção.

## Retorno visual do SME — encaminhado em 01/12/2026

A imagem encaminhada pede valores de negociação/entrada com separador de milhar,
mudança no card após cobrir custos fixos e totais ao final da tabela de vendas.
A menção a “lucro líquido” foi tratada como pergunta de negócio, não como alteração
automática de conceito. Após o esclarecimento, o usuário escolheu “Resultado
estimado do mês”. Ver DEC-015/016.

## Salvamento automático — 01/12/2026

O usuário propôs retomar o trabalho e salvar a cada ação. Foram diferenciadas uma
cópia JSON no navegador e a regravação do arquivo original no computador. Ele
escolheu explicitamente a segunda alternativa. A implementação usa permissão do
navegador e IndexedDB para a referência nativa; não atribuir ao `localStorage`
capacidade de guardar permissões ou sobrescrever arquivos. Ver DEC-017.

## Negociação integrada e viagens — 01/12/2026

Em novo retorno, o SME pediu uma visão semelhante ao controle de venda da
planilha, com custos e índices atualizando junto das condições comerciais.
Solicitou manter venda e contribuição no topo, retirar os outros dois cards e a
rosca, colocar parcelas abaixo da visão integrada e impacto mensal depois delas.
A transcrição visível reforça preparar os dados antes e negociar sem alternar
lugares para comparar entrada, parcelamento e resultado.

A conferência da aba VIAGEM encontrou totais semanais que não incluíam as linhas
de carro e cálculo de combustível separado dos valores manuais usados nas
semanas. O SME confirmou que o carro deve somar e que é preferível usar o
combustível calculado. Esclareceu almoço R$ 30/dia, jantar R$ 30/pernoite e
compensação R$ 24/dia por pessoa, com hotel por noite e café incluído.

Na confirmação final, três dias fora pagam três compensações (R$ 72); cinco dias,
R$ 120. Um único dia de ida e volta não tem compensação, jantar ou hotel.
O usuário autorizou a implementação depois desses esclarecimentos.

## Ajustes de apresentação e entrada — 02/12/2026

O usuário encaminhou novo retorno do SME: os cards que acompanhavam a rolagem
atrapalhavam a visualização, os percentuais de participação não faziam falta e o
espaçamento entre fornecedores poderia ser menor. Houve também relato de que a
contribuição não mudava com a entrada. A ligação e os áudios completos não foram
fornecidos; as transcrições visíveis estão incompletas.

A investigação do HTML publicado 0.1.5 mostrou atualização após confirmação do
campo, efeito da entrada quando há custo de antecipação e contribuição estável
quando esse custo é zero. Projetos novos começam com antecipação desativada,
mesmo com taxa de referência preenchida. Isso explica cenários possíveis, não
prova a causa do arquivo do SME.

O usuário autorizou os ajustes de apresentação e a indicação de estado/custo da
antecipação junto à entrada, sem mudança das regras financeiras. A nova planilha
enviada no fim da conversa foi explicitamente deixada para outra rodada.

## Venda futura — 03 e 04/12/2026

A planilha VENDA FUTURA exemplifica custo R$ 31.922,40, venda R$ 79.806 e aumento
de custo de 5%. O multiplicador inicial é 2,5 (acréscimo de 150% sobre o custo),
não margem de contribuição de 150%. Preservando o multiplicador sobre o custo
futuro de R$ 33.518,52, venda de referência R$ 83.796,30. Isso não determina a
contribuição após as despesas do protótipo.

O SME explicou que o preço não é garantido: a fábrica avisa uma data limite e
cobra aumento em pedidos enviados depois. O aumento afeta marcenaria, sem
percentual fixo, e ele considerou útil informar estimativas. Pediu contribuição
desejada de 33% antes do desconto e previsão das vendas restantes pela margem das
vendas realizadas. O usuário escolheu referências editáveis 2,8/2,0 e preço total
sugerido com aplicação explícita. Ver DEC-023/024.

Separadamente, o SME confirmou que a composição de iluminação calculou certo;
reclamou da navegação. Essa questão e a edição comercial na Proposta pertencem a
outra frente, não são implicitamente implementadas pelo cenário financeiro.
