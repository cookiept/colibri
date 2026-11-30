# Protótipo v3 · Avaliações Google das 35 lojas (vista do MVP)

Desde a v4.0 o protótipo mostra o que o MVP no Azure proposto à IT vai dar: as avaliações Google das 35 lojas Colibri, recolhidas todas as noites, lidas por IA na UE (tema, sentimento, tradução), com alertas por email e Teams e uma vista por equipa. Jira, Facebook e Instagram ficam para uma fase seguinte e aparecem só em Sources como "Later phase".

**Dados fictícios**, gerados em `js/dados-ficticios.js`: 35 lojas (uma por cada lado das áreas de serviço), dezembro 2023 a novembro 2026, cerca de 6 mil avaliações, autor só com iniciais, textos em português, inglês, espanhol e francês com tradução para inglês. Os nomes das lojas seguem áreas de serviço reais, mas as avaliações, notas e gestores são inventados. A interface está em inglês.

## Como abrir

Abrir `index.html` no browser (funciona com duplo clique, sem servidor). Também está publicado no GitHub Pages do repositório. Os endereços antigos (`#/cases`, `#/areas`) continuam a funcionar.

## Ecrãs

| Ecrã | Endereço | O que tem |
| --- | --- | --- |
| Visão geral | `#/overview` | Avaliações de 1–2 estrelas por mês, alertas recentes, avaliações por número de estrelas, rating Google; lojas com mais notas baixas, respostas por mês, temas com o NPS do VoC; "What changed" (loja × tema contra a média das lojas, avaliações sem resposta há mais de 3 dias, descidas de nota); últimas avaliações com a língua original. Botão **Export to PowerPoint** |
| Avaliações | `#/reviews` | Faixa "To handle" (New, In review, High severity, sem resposta há mais de 3 dias); filtros por estrelas, língua e tema; agrupar por estado, loja, estrelas ou tema; painel com o texto traduzido e o original, o que a IA leu, o histórico (incluindo o alerta enviado) e o modelo de resposta |
| Alertas | `#/alerts` | As duas regras do MVP e os alertas dos últimos 30 dias: a quem foram enviados e se a avaliação já teve resposta |
| Lojas | `#/stores` | As 35 lojas com pesquisa, filtros e ordenação; mapa de calor loja × tema |
| Ficha da loja | `#/stores/<nome>` | Área de serviço, autoestrada, sentido, gestor, aviso de descida de nota, avaliações por tratar, resumo, temas face à média das 35 lojas, evolução mensal, avaliações recentes |
| Fontes | `#/sources` | Google ligado (sincronização às 02:00), Jira e redes sociais para mais tarde; como funciona o MVP; o que cada API dá; carregar o histórico exportado pela agência; como as avaliações são lidas (tema, sentimento, tradução, gravidade, privacidade) |

O período (incluindo "Last 3 years", todo o histórico, sem comparação, e "Custom dates", um dia ou um intervalo de/até comparado com os mesmos dias imediatamente antes) e a loja escolhidos no topo aplicam-se a todos os ecrãs.

## Regras dos alertas

- **Low rating:** avaliação de 1 ou 2 estrelas. Email ao gestor da loja e mensagem no Teams para Operações, na manhã a seguir à recolha.
- **Rating drop:** média dos últimos 30 dias pelo menos 0,4 abaixo dos 90 dias anteriores, com 8 ou mais avaliações em cada período. Mensagem no Teams para Operações e Direção. Com menos avaliações a média salta demasiado e o alerta perde valor (com 5 avaliações e 0,3 de descida, 13 das 35 lojas davam alerta).

## Perfis por equipa

No fundo do menu, "View as" simula o login Microsoft (Entra ID) de cada equipa: Customer, Operations, Marketing e Management. Cada equipa começa com a sua ordem de blocos na Visão geral (por exemplo, Operations com os alertas primeiro, Management com o rating primeiro) e pode mudá-la; a ordem fica guardada por equipa.

## Cores

- Verde para o que é bom (desce o número de reclamações, sobe o rating), vermelho para o que é mau, cinzento quando é neutro.
- Verde Colibri (#005555, do Design System Grupo Brisa) para os dados, a navegação e as ações secundárias: gráficos, barras, mapa de calor, ícones, item ativo do menu.
- Rosa Colibri (#B62454) só no logótipo, no ecrã de carregamento e no botão da ação principal.
- Cinzento só para texto, fundos e linhas de comparação (por exemplo a média das áreas).
- Avisos (toasts): verde com visto quando algo correu bem, vermelho com cruz quando falhou.

## Tipo de gráfico por cartão

Cada cartão da Visão geral foi revisto pelo tipo de dado que mostra:

| Cartão | Dado | Forma | Porquê |
| --- | --- | --- | --- |
| 1–2 star reviews | Contagem por mês | Colunas | Contagens de períodos fechados comparam-se melhor em colunas do que numa linha, que sugere continuidade entre meses. Valor de cada mês ao passar o rato |
| Reviews | Avaliações por número de estrelas | Barras horizontais de 5 a 1 estrela | Cinco categorias com ordem; vermelho nas 1–2 estrelas, que geram alerta |
| Google rating | Média por mês | Linha | Valor contínuo ao longo do tempo. Eixo com escala marcada (passos de 0,5) para não exagerar variações pequenas; período escolhido sombreado |
| Alerts | Eventos recentes | Lista | Não é um gráfico |
| Stores | Ranking de 5 lojas | Barras horizontais ordenadas | Comparar partes entre si; percentagem e número |
| Replies by month | Respondido / sem resposta por mês | Colunas empilhadas | Divisão a mudar ao longo do tempo; taxa de resposta no tooltip |
| Topics | Várias medidas por tema | Tabela | Mais do que uma medida por linha |
| What changed | Uma série contra a média | Linha em destaque e média a cinzento | A série que importa a cor, o contexto a cinzento; eixo marcado e período sombreado |
| Topics by store | Grelha loja × tema | Mapa de calor numa só cor | Magnitude numa grelha |

## Exportar para PowerPoint

**Export to PowerPoint** na Visão geral cria um `.pptx` com 7 diapositivos (capa, números principais, estrelas e lojas, respostas, temas com média de estrelas e NPS do VoC, What changed, últimas avaliações) para o período, a loja e a equipa escolhidos. Os gráficos são gráficos nativos do PowerPoint (dados editáveis em Excel), as tabelas são tabelas e os textos são caixas de texto. Usa a biblioteca PptxGenJS 3.12 (licença MIT), guardada em `js/vendor/` para funcionar sem internet; só é carregada quando se carrega no botão.

## Menus dos filtros

Os filtros usam menus desenhados pelo site e não a lista do browser. Seguem o padrão *select-only combobox* do W3C ARIA Authoring Practices: setas, Enter, Espaço, Esc, Home, End, Tab e escrever as primeiras letras. O `<select>` nativo continua escondido na página como fonte do valor. Não usamos ainda `appearance: base-select` porque o Firefox não o suporta.

## Organizar a Visão geral

- Carregar no botão de ícone (grelha) ao lado de Export, ou manter o dedo/rato premido num bloco, para entrar em modo de edição (os blocos tremem). Fica fora dos filtros porque é uma ação rara; ao editar aparece uma barra com **Reset order** e **Done**.
- Arrastar um bloco para o lugar de outro.
- **Done** ou `Esc` para sair. **Reset order** volta à ordem da equipa.
- A ordem fica guardada neste browser (`localStorage`), uma por equipa.

## Carregamento

O ecrã com o colibri a bater as asas só aparece se o carregamento real (scripts, tipos de letra, imagens) demorar mais de 0,3 s. Não há tempo de espera artificial.

## Referências

- Organização: navegação lateral agrupada e base neutra (kits shadcn/ui), tabela agrupada com estados a cheio (monday.com), ficha de entidade com ações pendentes em destaque (aplicações de RH).
- Componentes: sinal que liga causa e efeito (Officevibe); comentários na mesma letra sem serifa da interface, sem aspas decorativas; cartões tingidos com número, variação em pílula escura e mini gráfico, filtros e botões em pílula (dashboards de e-commerce).
- Movimento: painel do caso desliza da direita, páginas entram com fade, barras e anel crescem a partir de zero. Respeita `prefers-reduced-motion`.
- Gráficos: ECharts 5.5 (SVG). Barras simples, barra dividida e barras de temas em HTML/CSS.

## Ficheiros

```
v3/
├── index.html
├── css/app.css
├── js/
│   ├── dados-ficticios.js
│   ├── app.js
│   └── vendor/      PptxGenJS 3.12 (MIT) e a sua licença
└── assets/
    ├── colibri-logo.png
    └── logos/           Simple Icons (CC0)
```
