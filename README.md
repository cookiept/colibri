# Colibri VoC 360

Protótipo de um painel que junta numa só vista o que os clientes dizem das 35 lojas Colibri, para perceber o que corrige primeiro e onde.

**Ver online:** [cookiept.github.io/colibri](https://cookiept.github.io/colibri/)

## O que mostra

- **Visão geral:** NPS, classificação Google, volume de opiniões e taxa de resposta, com a evolução ao longo do tempo.
- **Prioridades:** temas ordenados por gravidade, incidência, amplitude, tendência e consistência entre fontes, para a rede e por loja.
- **Lojas:** ficha de cada loja, com mapa, comentários por tratar e relatório para PowerPoint.
- **Comentários:** todas as opiniões, com filtros, gravidade e estado.
- **Metodologia:** de onde vêm os números e como são calculados.

Fontes previstas: avaliações Google, survey VoC (Qualtrics), Jira (reclamações das lojas), STE/Salesforce (contactos escritos da UCB) e Facebook e Instagram.

## Estado

Fase de demonstração. **Todos os dados são fictícios**, gerados para mostrar como o painel ficaria. As ligações às fontes reais ficam para a fase seguinte.

## Tecnologia

Site estático em HTML, CSS e JavaScript, sem servidor nem instalação. Gráficos com ECharts e exportação com PptxGenJS. Publicado com GitHub Pages.

Para abrir localmente: `prototipos/v3/index.html` no browser.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `prototipos/v3` | Painel VoC 360 (versão atual) |
| `docs` | Âmbito, fontes de dados, modelo de dados, taxonomia e indicadores |
| `dados/exemplos` | Ficheiros de exemplo, só com dados fictícios |
| `CHANGELOG.md` | Histórico de versões |

## Nota

Repositório público: não contém dados reais de clientes.

Customer Experience, Grupo Brisa.
