# Pendências e perguntas

## Em aberto

| ID | Questão | Efeito |
|---|---|---|
| Q-001 | Receber a planilha de calendário e sua fórmula de limite de pedido à fábrica. | Fora da V1; não inventar calendário. |
| Q-002 | Conhecer demais planilhas e priorizar o produto definitivo com o SME. | A V1 não fecha o escopo do sistema. |
| Q-003 | Validar apresentação e cenários reais pelo uso do protótipo. | Feedback de descoberta, não aprovação presumida. |
| Q-004 | Confirmar convenções de arredondamento, reabertura e histórico para o sistema definitivo. | Convenções técnicas da V1 estão descritas em RN e RF; não são especificação contábil. |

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

O pedido original de o SME refazer três cenários foi retirado: os cálculos de
referência cabem ao agente. A conferência de intenção pelo SME ocorre com
exemplos concretos, sem exigir que ele produza resultados matemáticos abstratos.

O primeiro retorno de uso identificou a falta da composição de iluminação.
RF-009 registra a correção dentro da V1; Q-003 permanece aberta para a análise
continuada pelo SME, sem presumir aprovação de todos os demais fluxos.

O catálogo genérico foi autorizado depois pelo usuário como complemento da mesma
V1. Isso não significa aprovação do novo fluxo pelo SME; Q-003 continua aberta.
