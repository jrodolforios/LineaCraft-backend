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

O HTML atualizado (0.1.7, ainda V1) grava JSON no formato 5, com cenários de
reajuste futuro e base sugerida. Também carrega os formatos 1, 2, 3 e 4 sem modificar os valores anteriores
nem inventar custos ou composições. A viagem antiga continua manual até uma
edição explícita. Somente nos formatos 1 e 2, o catálogo começa vazio e as unidades
ficam não informadas. Os novos JSONs exigem o HTML atualizado; mantenha uma cópia
de segurança antes de passar a gravá-los com uma versão nova.

## Reajuste futuro e contribuição desejada

Em Cadastros → Fornecedores, classificar explicitamente a marcenaria. Referências
para novos projetos/inclusões: 2,8 para marcenaria e 2,0 para os demais, editáveis.
Arquivos anteriores preservam seus índices e recebem tipo “Não informado”; não
inferir marcenaria pelo nome. O orçamento demonstrativo mantém seus índices de
2,5 para preservar os exemplos financeiros.

No Controle da venda, “Venda futura e meta de contribuição” permite guardar
percentual e envio previsto. Reajuste anunciado usa o último dia de envio sem
aumento; somente envio após o limite aplica o aumento ao cenário. Estimativa do
gestor é uma hipótese explícita. Não existe percentual automático ou garantia.

Guardar premissas apenas simula: o custo em uso só muda por aplicação explícita,
com uma cópia das premissas. O custo de origem e o catálogo nunca são sobrescritos.
Pode-se aplicar/remover o custo previsto mantendo o preço de venda atual, ou
calcular e adotar uma base para pelo menos 33% antes do desconto. A sugestão usa
impostos, comissões e antecipação, não apenas markup. Desconto posterior reduz
a margem, preservando repasses. Alterar condições não recalibra a base adotada:
pedir nova sugestão. Vendas fechadas não recebem reprecificação automática.

O Dashboard mostra as vendas adicionais estimadas pela contribuição faltante
dividida pela margem ponderada das vendas realizadas. Sem margem positiva, não
inventar previsão. A estimativa supõe a mesma margem nas próximas vendas.

## Preparação e negociação

“Projetos e vendas” continua sendo o lugar para ambientes, itens e composições.
“Controle da venda” substitui o título da antiga Simulação, preservando a rota
`simulation` nos arquivos. Reúne custos, índices editáveis, desconto, entrada e
parcelamento; mantém venda/contribuição no topo, parcelas abaixo e impacto mensal
ao final. O fator de viagem/consumíveis é automático, não um markup independente.

Na 0.1.6, os cards não acompanham a rolagem, a tabela direta não exibe a coluna
“Participação” e seus espaçamentos são menores. Taxas sobre a venda e margem
continuam visíveis. A opção “Antecipar o saldo parcelado” fica junto à entrada,
com seu estado e o custo efetivamente deduzido da contribuição. Taxa e data da
antecipação continuam no painel de parcelas abaixo.

Não há nova fórmula: sem custo de antecipação, mudar somente a entrada muda o
saldo, não a contribuição. O painel explica antecipação desativada, taxa zero,
pagamento integral e ausência de dias futuros. Confirme campos com Enter, Tab ou
clique fora. Arquivos da 0.1.5 permanecem compatíveis sem migração.

“Calcular / detalhar” na linha Viagem ou “Calcular viagem” no projeto abre o editor.
Transporte usa combustível calculado ou uma estimativa por viagem. Cada período
representa uma estadia de trabalho contínua; pessoas e dias são informados, não
deduzidos das equipes. O total só substitui o custo registrado ao clicar Aplicar.
Valores de referência de alimentação/compensação são editáveis; preencha a diária
real de hotel quando houver cobrança.

## Arquivo de trabalho e salvamento automático

Em Chrome/Edge desktop compatível, o usuário escolhe um JSON pelo seletor nativo e
autoriza a gravação. Na primeira abertura, o modal permite criar o arquivo a
partir do estado inicial ou abrir um JSON existente. Cada alteração aplicada é
gravada no arquivo escolhido; formulários ainda não aplicados não são enviados.

A referência ao arquivo fica em IndexedDB, não em `localStorage`: referências
nativas não são JSON serializável. A próxima abertura tenta retomar o arquivo,
pedindo uma nova autorização quando necessário. Limpar os dados do navegador ou
mudar de navegador/endereço pode exigir selecionar novamente o JSON, mas não
apaga o arquivo no computador. Não há upload de dados ou sincronização.

“Exportar cópia JSON” mantém o backup manual. “Arquivo de trabalho” permite
reautorizar, abrir outro arquivo ou salvar o trabalho como outro JSON. Falhas e
alterações externas pausam a gravação; manter a aba aberta e preservar uma cópia
antes de recarregar. Onde a API não estiver disponível, o modo manual exige opção
explícita. O diálogo nativo/permissões do sistema precisam de confirmação no
navegador real do usuário; os limites da verificação estão em `validacao.md`.

## Publicação no GitHub Pages

Endereço do protótipo: <https://prototipo.lineacraft.cloudme.com.br/>.

O workflow `.github\workflows\publish-prototype.yml` publica somente
`docs\prototipo\index.html` na raiz do site. Documentação, testes e arquivos JSON
de usuários não fazem parte do artefato publicado.

Atualizações na `main` que alterem o HTML, seus testes ou o workflow executam os
cenários financeiros/JSON e publicam o site. Também há execução manual pelo
GitHub Actions. A publicação não transforma o protótipo em sistema de produção.

O usuário autorizou tornar o repositório atual público (DEC-018). Portanto, a
documentação, os testes e o histórico são acessíveis no GitHub, mesmo não fazendo
parte do site. Não incluir dados reais, planilhas originais ou guias privados.
O arquivo de trabalho continua no computador do usuário; o Pages não recebe seus
JSONs. Ao mudar do HTML local para o endereço web, selecione novamente o JSON:
referências/permissões do navegador não são transferidas entre endereços.
