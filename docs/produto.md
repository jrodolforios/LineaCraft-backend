# Produto e protótipo V1

Estado: escopo inicial confirmado pelo usuário em 30/11/2026, com complementos
datados em `decisoes.md`. Regras financeiras confirmadas pelo SME são mantidas em
`regras-financeiras.md`.

## Objetivo

Ajudar pequenos e microempresários de móveis planejados a entender quanto cada
venda contribui para cobrir os custos fixos e a negociar considerando a realidade
do mês. Contribuição não significa lucro líquido.

O protótipo é uma ferramenta de descoberta com o SME. HTML único, offline e JSON
são restrições da V1, não decisões da arquitetura do futuro backend.

| ID | Requisito confirmado | Aceite |
|---|---|---|
| RF-001 | Cadastros de empresa, clientes, fornecedores, custos fixos e padrões financeiros. | Adicionar, editar e excluir; impedir exclusão de cliente/fornecedor usado em projetos. |
| RF-002 | Projetos por ambiente, com itens, fornecedor, quantidade, custo e dias por equipe. | Alterações recalculam a proposta; custo considera quantidade e markup por fornecedor. |
| RF-003 | Negociação por desconto ou preço total informado. | Repasses permanecem protegidos e a contribuição é exibida, inclusive negativa. |
| RF-004 | Dashboard mensal de vendas fechadas pela data de fechamento. | Propostas ficam fora do realizado; simulação é identificada e não duplica venda fechada. |
| RF-005 | Entrada, parcelas e antecipação simulada. | Valores das parcelas somam exatamente o saldo; mostrar custo e líquido separadamente. |
| RF-006 | Proposta ao cliente com ambientes, itens, valores, validade e prazos. | Não exibir custos de compra, RT, comissões, imposto interno, margem ou antecipação; impressão limpa. |
| RF-007 | Exportar e importar todos os dados em JSON. | Recuperar cadastros, projetos, condições e navegação; rejeitar versão/formato inválido sem substituir dados. |
| RF-008 | Um HTML autossuficiente e responsivo. | Abrir via arquivo local, sem CDN, fontes externas, backend ou conexão de rede. |
| RF-009 | Compor a iluminação de cada ambiente por materiais, quantidades e custos unitários. | Somar os componentes no custo do item, aplicar markup/desconto uma única vez e manter apenas o item agrupado na proposta. Salvar/restaurar o detalhamento em JSON sem alterar automaticamente arquivos anteriores. |
| RF-010 | Manter um catálogo genérico reutilizável de itens, ainda na V1. | Cadastrar, editar, excluir, buscar e filtrar descrição, categoria, unidade e custo de referência. Copiar itens para orçamento ou composição, preservando a inclusão manual e os valores já registrados. |
| RF-011 | Exibir e editar valores monetários no padrão brasileiro. | Preço negociado e entrada aparecem como `210.000,00` e `155.000,00`. Aplicar o mesmo padrão a custos, catálogo e componentes, sem alterar os centavos do JSON. Rejeitar entradas inválidas explicitamente. |
| RF-012 | Apresentar totais mensais e o resultado estimado após custos fixos. | Totalizar vendas fechadas e contribuição no rodapé da tabela. Card mostra “Falta cobrir”, “Ponto de equilíbrio” ou “Resultado estimado do mês”, conforme RN-012, sem chamar o excedente de lucro líquido contábil. |
| RF-013 | Gravar automaticamente o trabalho em um JSON escolhido pelo usuário no computador. | Pedir criação/abertura no primeiro acesso, guardar a referência e tentar retomar nas próximas aberturas. Serializar alterações aplicadas, indicar salvando/salvo/falha e não sobrescrever alterações externas detectadas. Manter cópia de segurança exportável e modo manual explícito quando necessário. |
| RF-014 | Calcular os gastos de viagem dentro do protótipo. | Somar os transportes e os períodos por pessoa/dia/pernoite segundo RN-013/014. Preservar totais manuais até Aplicar; guardar a composição no JSON e permitir consulta sem edição de vendas fechadas. |
| RF-015 | Negociar com uma visão integrada da formação do preço. | Exibir custos por fornecedor/despesa, índices, preços-base, custos sobre a venda e condições comerciais no mesmo painel. Manter apenas venda e contribuição no topo, sem gráfico de rosca; ordenar parcelas/antecipação antes do impacto mensal. Atualizar resultados sem substituir controles em edição. |
| RF-016 | Apresentar o Controle da venda sem sobreposição e com menos espaço secundário. | Cards de venda/contribuição seguem a rolagem normal, sem flutuar. Remover somente a coluna “Participação” dos custos diretos e compactar os espaçamentos sem reduzir a leitura dos valores ou a usabilidade dos campos. Preservar taxas e margem. |
| RF-017 | Explicitar o efeito da antecipação junto à entrada. | Mostrar o controle de ativação, seu estado e o custo efetivo ao lado da entrada; explicar quando não há custo ou condição válida. Taxas e datas permanecem acessíveis no painel de parcelas, sem mudança das fórmulas, padrões ou dados existentes. |
| RF-018 | Projetar reajuste da marcenaria em propostas futuras. | Informar percentual, origem e envio previsto; comparar com o prazo da fábrica quando anunciado. Guardar premissas sem reprecificar, aplicar uma cópia somente por aceite explícito e preservar custos originais. |
| RF-019 | Sugerir preço para contribuição de 33% antes do desconto. | Calcular com custos previstos e despesas reais do projeto, indicar meta inviável e mostrar o efeito do desconto. Aplicar somente por ação explícita, sem alterar índices ou catálogo. Não bloquear por margem mínima. |
| RF-020 | Estimar vendas restantes para cobrir os custos fixos. | Dividir contribuição faltante pela margem ponderada positiva das vendas fechadas; indicar a hipótese, zero quando já coberto e previsão indisponível sem margem positiva. |

## Limites

Não inclui autenticação, colaboração simultânea, integração fiscal, pagamento,
contratação de crédito, envio de proposta, cálculo de calendário da fábrica ou
produção CAD. Datas/prazos comerciais são preenchidos, não prometidos pelo app.

Custos fixos são valores recorrentes cadastrados, usados no mês selecionado;
histórico de versões desses custos por competência não está implementado.
Viagem pode ser informada como total manual ou por composição de transportes e
estadias. A calculadora não consulta mapas, reserva hotel nem integra prestadores.
Cada período é contínuo, sem calendário de fins de semana/feriados; separar
períodos quando houver retorno para casa.
O estado ativo fica em memória e, quando autorizado, é gravado automaticamente
no JSON de trabalho. No modo manual, somente exportar uma cópia persiste o
trabalho fora da página.
Vendas fechadas preservam índices e taxas; reabrir permite editar e remove a venda
do realizado até novo fechamento. Esse fluxo é uma proteção do protótipo, não um
modelo contábil definitivo.

## Dados demonstrativos

O orçamento-base usa os valores fornecidos, com nomes fictícios. O histórico usa
os quatro valores de venda/margem demonstrados, com custos e datas sintéticos.
Prazos exemplificativos e padrões numéricos não são regras universais.

## Complemento da V1 — composição de iluminação

Necessidade apontada pelo SME e encaminhada pelo usuário em 30/11/2026:
sensores, fitas de LED, fontes e perfis precisam ser calculados no protótipo,
sem depender de outra planilha. O primeiro HTML tinha somente o total agregado;
esse detalhamento é uma omissão corrigida ainda na V1, não uma versão de produto V2.

Em cada ambiente, “+ Composição” inicia a composição. “Editar composição” altera
o detalhamento de um item existente; “Compor custo” permite detalhar um custo
manual. As alterações só entram no projeto ao aplicar. Vendas fechadas permitem
consulta, não edição financeira sem reabertura.

O exemplo novo corrige a iluminação da sala para R$ 353,40, por autorização do
usuário (DEC-013). JSONs anteriores preservam inclusive os R$ 413,40 e continuam
como custos manuais até uma edição explícita. Não há atualização automática de
preços entre projetos: os valores ficam no item.

## Complemento da V1 — catálogo genérico

Escopo confirmado pelo usuário em 30/11/2026 (DEC-014). Em vez de restringir o
cadastro à iluminação, usar “Cadastros → Catálogo de itens” para materiais e
serviços. Campos: descrição, categoria, unidade e custo de referência. Categoria
serve para organizar e filtrar; não define cálculos.

Em cada ambiente, “Do catálogo” prepara um item de orçamento, exigindo a escolha
do fornecedor no projeto. “+ Composição” permite adicionar componentes do catálogo
e componentes manuais. “+ Item manual” continua disponível.

Nome, unidade e custo são copiados ao selecionar, não vinculados financeiramente
ao catálogo. Alterar ou excluir a referência não modifica inclusões anteriores,
mesmo em propostas abertas. Novas inclusões usam os valores atuais. A cópia pode
ser ajustada explicitamente sem alterar o cadastro. Não existe composição
recursiva, controle de estoque, compras ou conversão automática de unidades.

Fornecedor e markup permanecem no item do projeto. Viagem, consumíveis de montagem,
impostos e comissões continuam em seus fluxos específicos, sem generalização.
O JSON guarda o catálogo e as cópias nos projetos. Arquivos anteriores são
preservados; não há extração automática de um catálogo a partir das composições.

## Ajustes visuais do SME — 01/12/2026

Retorno encaminhado por imagem pelo usuário: separador de milhar nos campos de
preço/entrada, identificação do resultado positivo e total ao final das vendas.
DEC-015 admite a apresentação monetária e os totais. DEC-016 registra o nome
“Resultado estimado do mês” escolhido pelo usuário após esclarecer a diferença
em relação a lucro líquido contábil.

A formatação ocorre ao confirmar ou sair do campo, sem movimentar o cursor a
cada tecla. Aceita digitação sem agrupamento e preserva centavos; as quantidades,
taxas e percentuais continuam numéricos. O JSON permanece no formato 3, com
dinheiro em centavos inteiros e sem revisão dos preços anteriores.

## Arquivo de trabalho — 01/12/2026

O usuário escolheu regravar um arquivo JSON no computador (DEC-017), em vez de
manter somente uma cópia no armazenamento do navegador.

Na inicialização, procurar a referência em IndexedDB e conferir a permissão.
Com acesso concedido, ler e validar o arquivo atual, não uma cópia antiga. Se não
houver referência ou a permissão precisar de intervenção, mostrar o modal.
Criar um JSON grava inicialmente o estado exibido; abrir um existente lê seus
dados antes de ativá-lo. Arquivo inválido não substitui o trabalho em memória.

O autosave abrange mudanças já aplicadas a cadastros, projetos, condições e
navegação. Rascunhos em formulário aguardam “Aplicar”; campos diretos aguardam
confirmação/saída do campo. Operações em sequência não podem gravar snapshots em
ordem inversa. O status só indica salvo depois da conclusão da gravação.

Falha de permissão, leitura ou escrita pausa o autosave, preserva a memória e
oferece reautorização, exportação de cópia ou outro arquivo. “Salvar como” exige
um destino diferente do ativo. Não há gravação silenciosa em um arquivo não
escolhido. Navegadores sem suporte oferecem modo manual claramente identificado.

O fluxo requer File System Access API em contexto seguro e foi projetado para
Chrome/Edge desktop. Permissões podem expirar entre sessões. Referência persistida
não garante permissão permanente. Não há colaboração multiusuário: abas do mesmo
endereço usam Web Locks e conferência do conteúdo antes da escrita. Programas
externos não participam desse bloqueio; não editar o arquivo simultaneamente.

## Controle da venda e viagens — 01/12/2026

O retorno do SME e as confirmações seguintes originaram DEC-019/020. O usuário
autorizou os sete ajustes consolidados. Reutilizar as telas existentes: detalhar
o projeto antes e negociar no Controle da venda, sem criar uma nova etapa de
navegação ou alterar a proposta ao cliente.

O painel integra custos diretos, markups por fornecedor, fatores automáticos de
proteção de repasses, custos sobre a venda e condições comerciais compactas.
Markups e taxas editados ali pertencem ao projeto, não aos padrões do cadastro.
Preço/entrada/parcelas atualizam os resultados após confirmação do campo. Dados
inconsistentes devem indicar erro e retirar resultados obsoletos, não apresentá-los
como se correspondessem à condição inválida.

São retirados os cards superiores de custo variável e recebimento líquido e o
gráfico “Para onde vai o valor da venda?”. Seus cálculos não são removidos. O custo
variável e a contribuição continuam na formação do preço; a antecipação continua
nas parcelas. O dashboard mensal mantém seu gráfico.

Viagens mantêm a proteção do desconto e o rateio por dias dos ambientes. Pessoas
fora podem variar por período e não são automaticamente iguais ao número de
equipes de montagem. A composição é interna e não aparece na proposta comercial.
JSONs antigos preservam seus totais, inclusive R$ 8.100 do exemplo; não reconstruir
o detalhe com suposições a partir desse número.

## Clareza e densidade da negociação — 02/12/2026

O novo retorno do SME pediu que os cards deixassem de acompanhar a rolagem,
remoção da coluna de percentuais “do custo”/“do preço” e menor espaçamento entre
fornecedores. O usuário autorizou esses ajustes em DEC-021. A coluna de taxas e
percentual efetivo das despesas sobre a venda e a margem não são removidas.

O relato de que a contribuição não variava com a entrada foi investigado na
0.1.5. Em cenários de referência, com custo de antecipação, a contribuição já
variava; sem esse custo, permanecia igual. A causa do cenário específico do SME
não foi comprovada e continua em Q-020. Não classificar uma hipótese como bug
financeiro confirmado.

DEC-022 autoriza melhorar a clareza sem alterar regras: mover a opção de
antecipação para junto da entrada, mostrar estado/custo e explicar a ausência de
efeito financeiro quando a opção está desativada, a taxa é zero, o pagamento é
integral ou os vencimentos não têm dias futuros. Condições inconsistentes mostram
resultado indisponível, não custo zero fictício. Projetos novos continuam sem
antecipação ativada automaticamente.

O formato JSON continua 4 e a versão do HTML passa a 0.1.6. A nova planilha
mencionada no fim da conversa não integra esta rodada.

## Complemento de venda futura — 04/12/2026

As respostas do SME confirmam ausência de garantia, aumento após o prazo de envio
à fábrica, alcance somente da marcenaria e percentual informado pelo gestor.
Também admitem estimativa de reajuste. A resposta sobre vendas fechadas pediu
previsão de equilíbrio mensal; não confirmou reprecificação de vendas fechadas.

O usuário escolheu 2,8 (não 2,7) editável para marcenaria, 2,0 para outros e
sugestão de preço total para 33% antes do desconto, usando markups como referência
e aplicação explícita. Ver DEC-023/024 e RN-016/018.

A 0.1.7 implementa somente este complemento. Pedidos anteriores de edição
comercial na Proposta, nova disposição dos blocos e composição inline continuam
separados e não estão implementados nesta entrega.
