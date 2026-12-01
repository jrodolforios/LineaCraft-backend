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

## Limites

Não inclui autenticação, colaboração simultânea, integração fiscal, pagamento,
contratação de crédito, envio de proposta, cálculo de calendário da fábrica ou
produção CAD. Datas/prazos comerciais são preenchidos, não prometidos pelo app.

Custos fixos são valores recorrentes cadastrados, usados no mês selecionado;
histórico de versões desses custos por competência não está implementado.
Viagem é informada pelo custo total estimado; a V1 não reproduz o cálculo
detalhado por veículo, hospedagem ou pessoa da aba original.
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
