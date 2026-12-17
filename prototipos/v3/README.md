# Protótipo v3: Colibri VoC 360

Versão atual do painel, publicada em [cookiept.github.io/colibri](https://cookiept.github.io/colibri/).

**Dados fictícios**, gerados em `js/dados-ficticios.js`: 35 lojas, dezembro de 2023 a novembro de 2026, avaliações Google, respostas ao survey VoC, Jira (reclamações das lojas), STE/Salesforce (contactos escritos da UCB) e comentários do Facebook e Instagram. Os nomes das lojas seguem áreas de serviço reais. As opiniões, as notas, os gestores e as fotos dos gestores são inventados.

## Páginas

| Página | Endereço | O que tem |
| --- | --- | --- |
| Visão geral | `#/overview` | NPS, classificação Google, opiniões e respondidos; NPS e saldo Google ao longo do tempo; sentimento; onde atuar. Exporta para PowerPoint |
| Prioridades | `#/priorities` | Temas ordenados pela pontuação de prioridade, para a rede e por loja, com o detalhe por momento da paragem e o que os clientes escreveram |
| Lojas | `#/stores` | As 35 lojas com pesquisa, filtros e ordenação |
| Loja | `#/stores/<nome>` | Mapa, classificação, comentários por tratar, onde atuar, temas e evolução face à média. Exporta o relatório da loja para PowerPoint |
| Comentários | `#/feedback` | Todas as opiniões, com filtros, agrupamento e o detalhe de cada uma |
| Metodologia | `#/method` | Fontes, períodos, quem escreve, regras de gravidade e cálculo da prioridade |

## Como abrir

Abrir `index.html` no browser. Não precisa de servidor nem de instalação.

## Bibliotecas

- ECharts 5.5 (Apache 2.0) para os gráficos.
- PptxGenJS 3.12 (MIT) para exportar para PowerPoint, em `js/vendor/`.
- Leaflet 1.9 (BSD) para os mapas, em `js/vendor/`, com mapas do OpenStreetMap.
