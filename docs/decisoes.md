# Decisões

DEC-001 a DEC-014 datadas de 30/11/2026; decisões posteriores indicam sua data.
Não confundir aprovação de escopo com implementação, commit, publicação ou
validação end-to-end.

| ID | Decisão e origem | Motivo / limite |
|---|---|---|
| DEC-001 | Usuário: HTML único, offline, salvar/carregar JSON. | Iterar o levantamento com o SME sem backend. Não define arquitetura definitiva. |
| DEC-002 | Usuário: cinco áreas, incluindo proposta ao cliente. | Cadastros, projetos/vendas, simulação, dashboard e proposta. |
| DEC-003 | Usuário: markup editável e preço negociado. | Precificação por fornecedor, confirmada depois pelo SME; não recomendar preço automaticamente pelo mês. |
| DEC-004 | Usuário: vendas fechadas pela data de fechamento. | Parcelas recebidas não definem o realizado mensal. |
| DEC-005 | Usuário: antecipação pela taxa mensal simples/base 30. | Escolhida a aba de cheques, não o percentual fixo de 10% do dashboard. |
| DEC-006 | Usuário: dados do exemplo com nomes fictícios. | Não versionar arquivos originais nem identidades reais. Histórico parcial exige custos sintéticos identificados. |
| DEC-007 | SME: retirada/emprestimos entram; despesas por gestor. | Valor mensal a cobrir reflete a realidade informada. |
| DEC-008 | SME: repasses protegidos, RT/comissões com deduções. | Detalhes canônicos em RN-003, RN-005 e RN-006. |
| DEC-009 | SME: consumíveis estimados por equipe, proporcional a dias aceito. | Não são salários; não arredondar obrigatoriamente para semanas completas. |
| DEC-010 | SME: imposto sobre a venda total após desconto; sem margem mínima. | Percentual preenchido pelo gestor. Margem negativa não é um bloqueio comercial. |
| DEC-011 | SME: validade, entrega e montagem na proposta. | Campos configuráveis; não há duração universal aprovada. |
| DEC-012 | Usuário: documentação versionada orientada a agentes. | Separar fonte, hipótese, decisão e aceite; manter IDs e roteamento em AGENTS.md. |
| DEC-013 | Usuário: acrescentar a composição de iluminação ainda na V1 e corrigir somente o exemplo novo da sala para R$ 353,40. | Omissão identificada no uso pelo SME. Preservar os valores dos JSONs já salvos, inclusive propostas e vendas com R$ 413,40 de iluminação na sala. Não completar componentes automaticamente. |
| DEC-014 | Usuário: generalizar o catálogo de itens e usá-lo no orçamento e nas composições, ainda na V1. | Descrição, categoria, unidade e custo de referência; inclusão manual preservada. Copiar os valores, sem atualização retroativa. Manter fornecedor/markup no projeto e os demais fluxos financeiros separados. |
| DEC-015 | 01/12/2026 — SME solicitou formatação monetária brasileira e total ao final das vendas; usuário autorizou os ajustes. | Padronizar campos monetários e totalizar vendas/contribuição do mês, sem mudar os valores do JSON. |
| DEC-016 | 01/12/2026 — Usuário escolheu “Resultado estimado do mês” para o card positivo. | Após esclarecer que contribuição menos custos fixos informados não necessariamente é lucro líquido contábil. Manter “Falta cobrir” no negativo e “Ponto de equilíbrio” no zero. |
| DEC-017 | 01/12/2026 — Usuário escolheu regravar automaticamente um arquivo JSON no computador. | Não apenas salvar uma cópia em localStorage. Usar seleção/permissão nativa, referência em IndexedDB e gravação serial de alterações aplicadas, com retomada e falhas explícitas. Preservar backup manual e identificar ambientes sem suporte. |
| DEC-018 | 01/12/2026 — Usuário autorizou tornar o repositório atual público e publicar o protótipo no GitHub Pages. | Substitui a intenção anterior de manter este repositório privado. Código, documentação, testes e histórico ficam públicos no GitHub; o artefato do site contém somente o HTML. JSONs de trabalho continuam locais. |
| DEC-019 | 01/12/2026 — SME solicitou visão integrada de negociação; usuário autorizou implementar os sete ajustes consolidados. | Reorganizar a Simulação como Controle da venda, com custos/índices/condições juntos, dois indicadores no topo, sem rosca, parcelas e depois impacto mensal. Reutilizar as telas de preparação, negociação e proposta. |
| DEC-020 | 01/12/2026 — SME confirmou transporte e diárias da viagem. | Incluir estimativas do carro, preferir combustível calculado sem duplicar o valor manual, almoço por dia, jantar/hotel por noite e compensação em todos os dias trabalhados de uma estadia, inclusive a volta; bate-volta sem compensação. Ver RN-013/014. |
| DEC-021 | 02/12/2026 — Usuário autorizou os ajustes visuais solicitados pelo SME. | Retirar a fixação na rolagem dos cards, remover a coluna “Participação” dos custos diretos e compactar a tabela sem perder leitura; manter taxas e margem. |
| DEC-022 | 02/12/2026 — Usuário autorizou explicitar a antecipação junto à entrada, preservando a fórmula atual. | A investigação não reproduziu falha financeira após confirmar a entrada; o cenário específico do SME continua pendente. Mostrar ativação e custo efetivo, sem ligar antecipação automaticamente ou alterar valores antigos. Nova planilha fora desta rodada. |
| DEC-023 | 04/12/2026 — SME esclareceu o reajuste futuro e pediu previsão mensal de equilíbrio. | Sem garantia; envio após o limite sofre aumento, somente marcenaria, percentual não fixo. Permitir hipótese do gestor. Previsão de vendas baseada na margem média ponderada realizada, sem reprecificar vendas fechadas. |
| DEC-024 | 04/12/2026 — Usuário escolheu marcenaria 2,8, outros 2,0 e base sugerida para 33% antes do desconto. | Markups editáveis como referências; cálculo de preço total considera custos previstos e despesas e só é aplicado com aceite. A meta não é margem mínima nem garantia após desconto. Preservar índices/valores anteriores. |

A extração de fórmulas confirmou o comportamento observado de deduções,
gross-up e rateio. Isso é evidência da planilha, não aprovação automática de
qualquer detalhe legado. Campos estáticos e percentuais hardcoded da planilha
não devem ser reproduzidos como constantes universais.
