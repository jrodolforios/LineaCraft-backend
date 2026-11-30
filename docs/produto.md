# Produto e protótipo V1

Estado: escopo confirmado pelo usuário em 30/11/2026. Regras financeiras
confirmadas pelo SME são mantidas em `regras-financeiras.md`.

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

## Limites

Não inclui autenticação, colaboração simultânea, integração fiscal, pagamento,
contratação de crédito, envio de proposta, cálculo de calendário da fábrica ou
produção CAD. Datas/prazos comerciais são preenchidos, não prometidos pelo app.

Custos fixos são valores recorrentes cadastrados, usados no mês selecionado;
histórico de versões desses custos por competência não está implementado.
Viagem é informada pelo custo total estimado; a V1 não reproduz o cálculo
detalhado por veículo, hospedagem ou pessoa da aba original.
O estado está em memória: somente exportar JSON persiste o trabalho fora da página.
Vendas fechadas preservam índices e taxas; reabrir permite editar e remove a venda
do realizado até novo fechamento. Esse fluxo é uma proteção do protótipo, não um
modelo contábil definitivo.

## Dados demonstrativos

O orçamento-base usa os valores fornecidos, com nomes fictícios. O histórico usa
os quatro valores de venda/margem demonstrados, com custos e datas sintéticos.
Prazos exemplificativos e padrões numéricos não são regras universais.
