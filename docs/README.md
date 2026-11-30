# Documentação para agentes

Esta pasta é a referência versionada para descoberta de requisitos do LineaCraft.
Markdown deve permanecer legível por pessoas e agentes, sem depender de uma sessão.

## Ordem de leitura

1. `produto.md`: objetivo, escopo e critérios da V1.
2. `decisoes.md` e `pendencias.md`: decisões admitidas e limites.
3. `regras-financeiras.md` e `validacao.md`: quando a tarefa envolver cálculos.
4. `fontes\contexto-inicial.md`: quando for necessário entender a origem.

## Estados e origem

- **Confirmado pelo usuário:** decisão de escopo ou comportamento do protótipo.
- **Confirmado pelo SME:** regra de negócio explicada nas respostas encaminhadas.
- **Observado:** comportamento da planilha; sozinho não aprova uma regra.
- **Proposto:** opção do agente, ainda sem aprovação.
- **Pendente:** informação que falta.

Requisitos usam IDs `RF-*`; regras, `RN-*`; decisões, `DEC-*`; perguntas, `Q-*`;
cenários de aceite, `CT-*`. Preserve os IDs. Cada registro identifica origem,
estado e um resultado verificável.

Respostas novas devem atualizar o documento responsável, encerrar a pendência e
referenciar a decisão; não duplicar a regra em vários lugares. O Git guarda o
histórico, sem cópias de pastas por versão. Uma decisão posterior não apaga sua
origem. As respostas do SME foram encaminhadas pelo usuário em 30/11/2026.

## Artefatos do levantamento de requisitos

Caminhos relativos à raiz do repositório.

- `docs\prototipo\index.html`: protótipo exploratório para testar cenários com o SME;
  abrir diretamente em Chrome/Edge, sem servidor.
- `docs\prototipo\tests\prototype.test.cjs`: exemplos executáveis de cálculos e persistência;
  executar com Node, sem instalar dependências.

O protótipo faz parte do levantamento, não da implementação do sistema
definitivo. Seu comportamento não aprova requisitos por si só. O retorno do SME
deve atualizar as regras, decisões e pendências documentadas antes de ser tratado
como especificação do produto.

JSON exportado contém custos internos: é arquivo de trabalho, não proposta ao
cliente. A proposta tem uma visualização própria e pode ser impressa em PDF.
Áudios, planilhas originais e dados identificáveis não pertencem ao repositório.

O HTML atualizado (0.1.2, ainda V1) grava JSON no formato 3, com catálogo e unidades.
Também carrega os formatos 1 e 2 sem modificar os valores anteriores nem inventar
composições, unidades ou preços. Nesses arquivos, o catálogo começa vazio e as
unidades ficam não informadas. Os HTMLs anteriores não carregam o novo formato:
usar o arquivo atualizado para continuar o levantamento.
