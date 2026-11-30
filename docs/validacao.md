# Cenários de aceite

Valores monetários arredondados ao centavo. As regras vêm de
`regras-financeiras.md`. Resultados esperados não significam execução ou aprovação
visual pelo SME. Comando financeiro/JSON:
`node --test docs\prototipo\tests\prototype.test.cjs`.

## CT-001 — Orçamento-base

Itens: R$ 98.473,60; markup 2,5; viagem R$ 8.100,00; 25 dias, uma equipe,
consumíveis semanais R$ 225,00; desconto 20%.
RT 10%, vendedor 4%, conferente 2%, imposto 10%.
Entrada R$ 160.000,00, três parcelas em 30/60/90 dias, antecipação 3% ao mês.

| Resultado | Esperado |
|---|---:|
| Consumíveis | R$ 1.125,00 |
| Repasses protegidos | R$ 9.225,00 |
| Preço antes do desconto | R$ 257.715,25 |
| Venda | R$ 206.172,20 |
| RT | R$ 19.694,72 |
| Vendedor | R$ 7.090,10 |
| Conferente | R$ 3.545,05 |
| Imposto | R$ 20.617,22 |
| Antecipação | R$ 2.770,33 |
| Contribuição | R$ 44.756,18 |
| Recebimento após antecipação | R$ 203.401,87 |

O dashboard original usava R$ 4.617,22 de antecipação e R$ 42.909,29 de
contribuição. Não reproduzir esses valores ao aplicar DEC-005.

## CT-002 — Desconto de 15%

Repasses continuam R$ 9.225,00; venda R$ 218.481,40; preço antes do desconto
R$ 257.036,94. O preço antes do desconto muda junto com o gross-up.

## CT-003 — Pagamento integral

Entrada igual à venda, saldo e antecipação zero. No orçamento-base, contribuição
R$ 47.526,51. Zero parcelas é permitido apenas sem saldo.

## CT-004 — Dias e centavos

R$ 225/semana, sete dias, uma equipe: R$ 315. Duas equipes: R$ 630.
Rateio 10/10/5 dias: R$ 3.690, R$ 3.690, R$ 1.845.
Parcelas: R$ 15.390,74 + R$ 15.390,73 + R$ 15.390,73 = R$ 46.172,20.

## CT-005 — Mês e simulação

Histórico demonstrativo: R$ 129.000 em vendas e R$ 25.720 em contribuição.
Custos fixos R$ 80.000: falta R$ 54.280 de contribuição.
Orçamento-base em negociação não altera realizado. Se fechado no mesmo mês,
contribuição R$ 70.476,18 e falta R$ 9.523,82. Se fechado em outro mês, entra lá.

## CT-006 — Persistência e limites

Exportar, modificar a página e importar: recuperar todo o estado, inclusive
acentos, condições e seleção. JSON inválido, versões futuras, IDs duplicados,
datas impossíveis e referências quebradas devem preservar o estado atual.
Textos importados são dados, nunca HTML executável.

Validar no navegador: cadastros, projeto novo, edição, fechamento/reabertura,
download/importação reais, impressão sem dados internos e layout estreito.
Margem negativa deve ser informada sem política artificial de margem mínima.

## Evidência da entrega inicial — 30/11/2026

Os testes financeiros/JSON passaram no Node. No Chrome desktop headless em
Windows, com a rede desativada, foram exercitados os cadastros, edição, proteção
de exclusão de registros em uso, criação de ambiente/item, fechamento/reabertura,
download e importação reais de arquivos, rejeição de versão não suportada,
tratamento de texto importado como texto e botão de impressão.

Um PDF foi gerado com o CSS de impressão, sem os painéis internos. As cinco telas
foram verificadas em viewports de 1440, 768 e 390 pixels, sem overflow da página.
Os valores de referência dos cards cabem em uma linha na largura de telefone.
Não houve erros JavaScript ou requisições HTTP. Isso não equivale a teste em
telefone físico nem a validação de negócio pelo SME.

SHA-256 do HTML verificado:
`2dc6a6cba62a93b09ea4bb008e5790e443a799e2158f7189ec353cbe665aba0e`.
Esta evidência corresponde a esse arquivo, não a modificações futuras.
