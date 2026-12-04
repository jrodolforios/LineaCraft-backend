# Pendências e perguntas

## Em aberto

| ID | Questão | Efeito |
|---|---|---|
| Q-001 | Receber a planilha de calendário e sua fórmula de limite de pedido à fábrica. | Fora da V1; não inventar calendário. |
| Q-002 | Conhecer demais planilhas e priorizar o produto definitivo com o SME. | A V1 não fecha o escopo do sistema. |
| Q-003 | Validar apresentação e cenários reais pelo uso do protótipo. | Feedback de descoberta, não aprovação presumida. |
| Q-004 | Confirmar convenções de arredondamento, reabertura e histórico para o sistema definitivo. | Convenções técnicas da V1 estão descritas em RN e RF; não são especificação contábil. |
| Q-016 | Confirmar no Chrome/Edge do usuário o diálogo nativo, a permissão e a retomada do JSON escolhido no computador. | A verificação automatizada usa arquivos reais do armazenamento do navegador, mas substitui o seletor e respostas de permissão do sistema. Não garante integração com toda política/navegador local. |
| Q-020 | Identificar as condições exatas do relato do SME de contribuição invariável ao mudar a entrada. | Não foi reproduzido erro financeiro com antecipação e custo positivos na 0.1.5. Precisa das condições/print da antecipação ou JSON anonimizado do caso. DEC-022 melhora clareza, não confirma a causa. |
| Q-022 | Validar uso e apresentação dos cenários/base de 33% com o SME. | A implementação não é garantia de margem após desconto nem previsão de preço real da fábrica. |
| Q-023 | Implementar e validar os ajustes de usabilidade discutidos em 04/12: negociação na Proposta, disposição dos blocos e composição inline. | Fora do complemento de reajuste futuro 0.1.7; o cálculo da iluminação foi confirmado pelo SME, o incômodo era a navegação. |

## Esclarecidas

| ID | Resposta admitida | Referência |
|---|---|---|
| Q-005 | Custos fixos incluem retirada e empréstimos. | DEC-007, RN-001 |
| Q-006 | Markup por fornecedor; viagem/consumíveis compensam o desconto. | DEC-003, DEC-008, RN-002/003 |
| Q-007 | RT é comissão do especificador; bases com deduções. | DEC-008, RN-005/006 |
| Q-008 | Material semanal por equipe de dois montadores; proporção diária aceita. | DEC-009, RN-004 |
| Q-009 | Imposto sobre total vendido após desconto, com repasses. | DEC-010, RN-007 |
| Q-010 | Não existe margem mínima. | DEC-010, RN-009 |
| Q-011 | Proposta precisa de validade e prazos de entrega/montagem. | DEC-011, RF-006 |
| Q-012 | O total da sala incluía indevidamente o sensor do quarto. O usuário autorizou corrigir o exemplo novo, preservando arquivos anteriores. | DEC-013, RN-010, CT-007/008 |
| Q-013 | O usuário decidiu usar um catálogo genérico, não apenas um cadastro de iluminação. Preços são copiados e não recalculam inclusões anteriores. | DEC-014, RF-010, RN-011 |
| Q-014 | Em 01/12/2026 o usuário escolheu chamar o excedente de contribuição sobre os custos fixos de “Resultado estimado do mês”, não de lucro líquido contábil. | DEC-016, RF-012, RN-012 |
| Q-015 | O autosave deve regravar um arquivo escolhido pelo usuário, não apenas guardar um JSON no navegador. | DEC-017, RF-013 |
| Q-017 | Custos estimados do carro devem entrar no total; combustível calculado deve substituir a estimativa correspondente, sem somá-los na mesma linha. | DEC-020, RN-013 |
| Q-018 | Jantar e hotel são por pernoite; compensação inclui o dia trabalhado da volta em viagem com estadia, mas não existe no bate-volta. | DEC-020, RN-014 |
| Q-019 | O usuário autorizou resolver a organização visual dos itens 2–7 reaproveitando as telas, sem nova regra financeira para os 80%. | DEC-019, RF-015 |
| Q-021 | Retirar o comportamento flutuante, a coluna de participação e compactar os fornecedores, preservando taxas e margem. | DEC-021, RF-016 |
| Q-024 | Reajuste da marcenaria anunciado ou estimado; envio após o prazo, sem percentual universal. | DEC-023, RN-016 |
| Q-025 | Referências escolhidas: marcenaria 2,8 e demais 2,0, meta sugerida de contribuição de 33% antes do desconto. | DEC-024, RN-017/018 |
| Q-026 | A resposta sobre vendas fechadas direcionou uma previsão mensal, não confirmou simulação/reprecificação retroativa. | DEC-023, RN-019 |

O pedido original de o SME refazer três cenários foi retirado: os cálculos de
referência cabem ao agente. A conferência de intenção pelo SME ocorre com
exemplos concretos, sem exigir que ele produza resultados matemáticos abstratos.

O primeiro retorno de uso identificou a falta da composição de iluminação.
RF-009 registra a correção dentro da V1; Q-003 permanece aberta para a análise
continuada pelo SME, sem presumir aprovação de todos os demais fluxos.

O catálogo genérico foi autorizado depois pelo usuário como complemento da mesma
V1. Isso não significa aprovação do novo fluxo pelo SME; Q-003 continua aberta.
