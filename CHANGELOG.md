# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-PT/1.1.0/).

## [Por lançar]

### Alterado
- v3 (v4.87): "Desde quando" no detalhe de cada tema (primeiro mês acima do normal); bloco "O que os clientes elogiam" na Visão geral e na página da loja, com ligação aos elogios em Comentários.
- v3 (v4.86): gravidade 1 passa a "Residual", como no plano VoC 360.
- v3 (v4.85): vista Tema do gráfico NPS e Google sem texto solto (uma dica de um ponto tinha o atributo partido); dados de exemplo com elogios em todos os temas, para o saldo Google por tema deixar de ficar preso em −100.
- Limpeza para o repositório público: sem nomes de pessoas reais, sem referências a fornecedores ou propostas internas, README do v3 atualizado e capturas de teste removidas.
- v3 (v4.83): página de cada loja com "Exportar para PowerPoint": relatório da loja em 7 diapositivos editáveis (números principais, onde atuar, notas baixas por tema e por mês contra a média, comentários por tratar, opiniões por fonte).
- v3 (v4.82): sem pontos separadores em lado nenhum (site, títulos, PowerPoint, documentação). A informação separa-se por espaço, vírgula ou dois pontos.
- v3 (v4.81): página da loja: comentários de "Por tratar" e "Avaliações recentes" clicáveis por inteiro (abrem em Comentários), sem pontos entre a informação, gravidade e data alinhadas à direita; Resumo em 2 filas de 3.
- v3 (v4.80): "Sincronizado hoje, 02:14, próxima esta noite" passou a "Atualizado hoje, 02:14" com ponto de estado; ao clicar abre o estado de cada fonte e a próxima leitura.
- v3 (v4.79): colibri salta muito depressa entre vários pontos à volta do centro e pára em cada um, como um colibri real.
- v3 (v4.78): colibri volta à asa em oito, com as costas preenchidas; corpo a pairar mais depressa; texto do carregamento só para leitores de ecrã.
- v3 (v4.77): colibri do carregamento com as asas em borrão (como o olho vê um colibri real) e costas preenchidas, sem vazio no corpo quando as asas batem.
- v3 (v4.76): colibri do carregamento mais realista (batimento rápido em oito com rasto desfocado, corpo a pairar com a cabeça estável, cauda a mexer e um recuo rápido de vez em quando); no mapa, a loja selecionada mostra também a classificação.
- v3 (v4.75): no mapa das lojas o nome das vizinhas aparece sempre e a classificação só ao passar o rato.
- v3 (v4.74): calendário das Datas à escolha próprio (português, semana a começar à segunda, intervalo marcado a verde, Aplicar e Cancelar), em vez do calendário do browser.
- v3 (v4.73): Prioridades abre em Todo o histórico (a tendência compara os últimos 3 meses com os 3 anteriores); prioridade Alta/Média/Baixa com barras em vez de Atuar já/Vigiar/Acompanhar; barra de filtros igual em Prioridades, Comentários e Lojas (Momento e Gravidade passam a filtros); Datas à escolha dentro do filtro de período; comentários abertos fora da página Comentários abrem lá; Comentários abre só com Crítica aberta; mapa das lojas com etiquetas pequenas; linha da jornada corrigida.
- v3 (v4.72): site todo em português de Portugal (páginas, gráficos, dados de exemplo, modelos de resposta e PowerPoint), números e datas no formato português; links antigos das lojas em inglês continuam a abrir; corrigido o painel lateral dos comentários, que deixara de abrir desde a v4.57.
- v3 (v4.71): Priorities abre nos últimos 3 meses (precisa de tendência); Overview e restantes páginas abrem em All time. Um período escolhido passa para as outras páginas; o × volta ao default de cada página.
- v3 (v4.70): Period sem filtro por defeito ("All time", todo o histórico). Escolher um período ou datas passa a ser filtro aplicado (verde com ×). Texto da página Method atualizado.
- v3 (v4.69): menus abertos dentro de um cartão (ex.: Topic) já não ficam cortados pela borda do cartão.
- v3 (v4.68): vista Topic explica-se sozinha: "Worse/Better" no eixo, coluna "Gap" e valores em "N pts" (negrito a partir de 25) em vez de "Disagree".
- v3 (v4.67): NPS × Google e Sentiment over time mostram sempre a escala toda (−100 a 100), no site e no PowerPoint.
- v3 (v4.66): NPS e net scores sem "+"; Sentiment over time passa a sentimento líquido (positivo menos negativo), em que mais alto é melhor, como o NPS. Igual no PowerPoint.
- v3 (v4.65): na Overview, os filtros passam a ficar sempre por baixo do título, à esquerda, em qualquer largura. As outras páginas mantêm os filtros à direita.
- v3 (v4.64): na Overview, os filtros também ficam sempre à direita da capa, com ou sem "Custom dates".
- v3 (v4.63): com "Custom dates", os filtros que passam para a linha de baixo ficam alinhados à direita (antes saltavam para a esquerda). No telemóvel, as datas aparecem logo a seguir ao Period.
- v3 (v4.62): "VoC 360" ao lado do logo com a letra mais parecida com a da Colibri (Exo 2 Bold Italic, em SVG). Filtros aplicados ficam em verde claro com um × para limpar. "Theme" passa a "Topic" em todo o site. As linhas do Trend voltam a desenhar-se ao trocar de vista. O sentimento usa médias de 3 meses, como o NPS, para um tópico ter dados suficientes, e o rótulo no fim da linha já não mostra NaN.
- v3 (v4.61): os gráficos NPS × Google e Sentiment seguem o filtro de período. O período escolhido aparece a cor cheia e os meses antes ficam mais claros. Com 3 anos, o gráfico mostra os 36 meses. A frase por baixo passa a falar do período escolhido.
- v3 (v4.60): ao trocar entre Trend e Theme o gráfico aparece logo, sem desvanecer. Só as marcas se mexem: as linhas desenham-se e os pontos dos temas saem do zero.
- v3 (v4.59): os botões View (Trend | Theme) e Ranking (Whole network | Per store) passam para o canto superior direito de cada cartão.
- v3 (v4.58): controlos com nome. No topo, "Period" e "Store" (um só filtro geral para a página). Nos cartões, "View: Trend | Theme", "Theme: All" e "Ranking: Whole network | Per store" (antes "Colibri | Stores"), também em Priorities. Saiu o "Month by month / 3-month average": o gráfico usa sempre a média de 3 meses e o texto explica que mostra 12 meses com o período escolhido sombreado. Method atualizado.
- v3 (v4.57): ao trocar entre Trend e Theme, a vista antiga desaparece suavemente e a nova entra. Na vista Theme, os pontos de cada tema partem do zero e deslizam até ao valor, um tema de cada vez. Respeita a opção do sistema de reduzir animações.
- v3 (v4.56): o cartão Sentiment over time passa a ser uma só linha com a % de feedback negativo por mês (o eixo ajusta-se aos dados, o tooltip mostra negativo, neutro e positivo). Igual no PowerPoint.
- v3 (v4.55): na Overview, os botões Trend/Theme, Month by month/3-month average, Colibri/Stores, Share/Volume e os filtros de tema só redesenham o próprio cartão. Os números e os outros gráficos ficam quietos.
- v3 (v4.54): na Overview, o cartão NPS × Google fica só com as vistas Trend e Theme. O sentimento passa a ter um cartão próprio por baixo (Sentiment over time, com tema e % ou volume). A frase do gráfico NPS × Google deixa de tapar os meses.
- v3 (v4.53): em Priorities, ao abrir um tema vê-se o momento da jornada (Arriving, During the stop, At the counter, Shopping, Paying, After the stop), o caminho momento › tema e os motivos com contagem e %. Clicar num motivo mostra só os comentários desse motivo e cada comentário diz o seu motivo.
- v3 (v4.52): incentivar a partilha. Reviews Google por 10 mil transações no cartão Google da Overview, na tabela e na ordenação das lojas, no resumo de cada loja e numa faixa "Ask for reviews" com as lojas um quarto ou mais abaixo da média. Facebook passa a mostrar a recomendação sim/não (sem estrelas) e o Instagram só comentários. Nova vista Sentiment no gráfico da Overview (negativo, neutro e positivo por mês, em % ou volume) e diapositivo no PowerPoint. Method diz que o Google só dá o nome público.
- v3 (v4.51): o painel passa a VoC 360, mais simples, com cinco páginas. Overview com só 4 números (NPS, rating Google, feedback de todas as fontes, % respondido), o gráfico NPS × Google na mesma escala (por mês ou média de 3 meses, filtro por tema e loja, e vista por tema) e o top 5 de onde atuar. Nova página Priorities (tema × Colibri e tema × loja, com gravidade, incidência por 100 mil transações, amplitude, tendência e consistência entre fontes, e jornada → motivo → comentários). Feedback junta Reviews e Alerts com todas as fontes e gravidade 1–5 por regras, como o Text iQ (alertas = gravidade 4–5). Method substitui Sources: fontes e cobertura, perfil de quem escreve, regras de gravidade, fórmula da prioridade e períodos. As lojas ganham NPS, fontes e onde atuar. Dados de exemplo para VoC, CRM, Facebook/Instagram e transações.
- v3 (v4.50): cada número da Overview ganha uma linha com o que o explica (tema e loja com mais 1–2 estrelas, taxa e tempo de resposta, melhor e pior loja).
- v3 (v4.49): o cartão de alertas da Overview passa a ser uma lista: selo com o tipo de alerta, as palavras do cliente (ou a mudança de rating), a loja e quando. A linha toda abre o alerta e a seta fica centrada.
- v3 (v4.48): todos os gestores passam a ter o cartão igual ao da Carla (recorte à cintura em frente à loja). As fotos redondas foram refeitas a partir das mesmas imagens.
- v3 (v4.47): a autoestrada volta a aparecer traçada a verde no mapa real, agora com o traçado exato da estrada (OSRM sobre OpenStreetMap), e desenha-se ao abrir a loja como antes.
- v3 (v4.46): a CARTO passou a pedir chave para o mapa, por isso o mapa das lojas usa agora as imagens do próprio OpenStreetMap, com as cores suavizadas.
- v3 (v4.45): o mapa das lojas passa a ser um mapa real (Leaflet 1.9.4 local, com o mapa CARTO Voyager sobre OpenStreetMap). Posições reais das áreas de serviço vindas do OpenStreetMap, botões de zoom, o mapa desliza e o ponto segue a autoestrada entre lojas; o mapa desenhado fica como alternativa.
- v3 (v4.44): ícones do Outlook e do Teams maiores (27px num botão de 44px).
- v3 (v4.43): Email e Teams no cartão da gestora passam a botões só com o ícone da app, sem borda, com fundo suave ao passar o rato e o nome da ação num tooltip.
- v3 (v4.42): no cartão da gestora sai a etiqueta "Illustrative photo"; os botões Email e Teams têm os ícones das apps Outlook e Teams; a coluna lateral da página da loja passa de 290 para 340px.
- v3 (v4.41): a foto da loja no cartão da gestora vai de ponta a ponta na horizontal, sem moldura interior; mesma altura.
- v3 (v4.40): botões e nome deixam de ficar por cima da Carla: figura um pouco mais pequena e texto com 14px de folga, verificado de 390 a 1680px de largura.
- v3 (v4.39): a Carla fica cortada à cintura, rente ao fundo do cartão (como no 7A), sem fade. Google profile, serviços e "Compare with other stores" passam para um cartão à parte por baixo.
- v3 (v4.38): cartão da gestora no formato 5A: foto da loja mais alta em cima (190px, cantos arredondados), a Carla recortada a sair da parte de baixo da foto, à esquerda, e nome, função e botões Email e Teams à direita dela.
- v3 (v4.37): em Penafiel East, a Carla Matos aparece recortada até à cintura à esquerda, à frente de uma foto grande da loja, com o nome a branco à direita (foto gerada por IA, pessoa fictícia; fundo retirado com rembg). As outras lojas mantêm o avatar até terem foto de corpo (lista CORPO em app.js).
- v3 (v4.36): na ficha Store details, a foto da loja ocupa a largura toda no topo, com o gestor (avatar, nome e "Manager of Colibri <loja>") por cima da foto, no mesmo estilo da lista de lojas.
- v3 (v4.35): na ficha Store details, o gestor aparece com a foto da loja e a cara dele sobreposta ao canto (como o "Meet your host" do Airbnb), com "Manager of Colibri <loja>" e a indicação quando a foto é ilustrativa.
- v3 (v4.34): o mapa volta ao ponto com halo e ao rótulo verde para a loja atual (sem o alfinete da v4.32). Mantém-se a transição em que o ponto desliza pela autoestrada.
- v3 (v4.33): o cartão do gestor (capa com foto redonda ao centro) passa a "Store details", uma ficha simples alinhada à esquerda: Manager com avatar pequeno e botões Email e Teams, link para o perfil Google e serviços. Sai a autoestrada, que já está no mapa.
- v3 (v4.32): a loja atual no mapa passa a ser um alfinete verde Colibri com o colibri do logótipo, com a ponta na autoestrada; o nome fica num balão branco com seta a apontar para o alfinete. É o alfinete que desliza ao trocar de loja.
- v3 (v4.31): ao trocar de loja no mapa, o mapa fica fixo e o destaque desliza pela autoestrada até à nova loja (0,5 s); os números e as barras do lado direito contam até aos novos valores e o resto aparece com um fade curto. Respeita "reduzir movimento".
- v3 (v4.30): trocar de loja no mapa já não faz transição nem salta para o topo; "View store reviews" mantém a loja no caminho do topo (Stores / Loja / Reviews). Letra um degrau acima em todo o site, incluindo gráficos (nada abaixo de 11px, legendas 12–13px, texto 14px+); textos que usavam o cinzento claro (2,9:1) passam ao cinzento de 4,5:1 ou mais, como pede a WCAG 2.2 (1.4.3); verde das subidas mais escuro; nomes dos grupos em Reviews a preto; fundo mais escuro por trás do texto nas fotos das lojas; Topics com "↑ 16 more" em vez de "↑ 16 vs. prev.".
- v3 (v4.29): mapa da loja volta aos cards com nome e rating (sem os ícones SVG). Mantém-se o marco no canto e o Sort by da v4.28.
- v3 (v4.28): no mapa da página da loja, cada Colibri passa a ser um ícone da loja (SVG com o logótipo oficial vectorizado), com nome e rating ao passar o rato; a loja aberta tem o ícone maior e o nome visível. Canto do mapa só com o marco da autoestrada e km, que sai do título. Sort by sem "Most 1–2 star reviews"; por omissão ordena por Lowest rated.
- v3 (v4.27): "To handle" passa a texto simples, "5 open" (link para essas avaliações) e "2 overdue" a vermelho quando há avaliações à espera há mais de 3 dias; "All done" quando não há nada. Sort by com as opções habituais (Most 1–2 star reviews, Highest rated, Lowest rated, Most reviews, Most to handle, Name A–Z, Name Z–A). Letra maior em filtros, pesquisa e menus (14,5–15px).
- v3 (v4.26): lista de lojas sem pílulas em "To handle": o número passa a link que abre essas avaliações, com "oldest N d" por baixo (a vermelho a partir de 3 dias) e "—" quando não há nada. Letra da tabela um pouco maior. Corrigido "1 reviews".
- v3 (v4.25): no cartão da loja saem os cartões "From" e "Next"; as bolinhas do mapa passam a abrir a Colibri respetiva (tal como as etiquetas). O lado direito fica com o rating comparado com a autoestrada e com as 35 lojas, e uma linha de quatro números: ranking, avaliações, respondidas (com o tempo da primeira resposta) e por tratar, com ligação direta.
- v3 (v4.24): página da loja abre com um só cartão: o mapa real da autoestrada à esquerda (desenhado ao tamanho da caixa, cerca de 440px de altura em qualquer ecrã) e a ficha à direita, com a Colibri anterior e a seguinte no sentido da viagem e a distância. Sai a foto grande e a lista de áreas; a foto fica na faixa do cartão do gestor. A versão anterior fica no ramo `versao-4.23`.
- v3 (v4.23): mapa da autoestrada mais baixo (cerca de 400px, antes chegava a 720px) e lista ao lado compacta à mesma altura; etiquetas que se tocariam passam para o outro lado do pino ou escondem-se (a lista mantém-nas).
- v3 (v4.22): na página da loja, o mapa da autoestrada passa a mapa real: traçado verdadeiro das A1 a A6 (OpenStreetMap, via OSRM) sobre o contorno de Portugal e Espanha (Natural Earth), com as Colibri pelo km, a loja em destaque, a linha a desenhar-se ao abrir, escala em km e, ao lado, a lista no sentido da viagem com a distância entre áreas.
- v3 (v4.21): filtros aplicados ficam marcados (fundo verde-claro, contorno e ponto antes do valor), incluindo a pesquisa com texto. Na página da loja, a coluna lateral passa a cartão de perfil: foto da loja em faixa, foto grande do gestor, perfil Google, marco da autoestrada e serviços com ícones.
- v3 (v4.20): página de cada loja com ficha ao estilo Google Maps (foto limpa, rating com distribuição de 1 a 5 estrelas, posição entre as 35 lojas e a variação, link para o Google Maps) e mapa da autoestrada com as áreas Colibri por km, a loja em destaque e o rating das vizinhas. A versão anterior fica no ramo `versao-4.19`.
- v3 (v4.19): mais fotos de lojas Colibri. Seixal e Montemor passam a ter foto própria; Palmela, Alcácer do Sal, Almodôvar, Oeiras e Estremoz deixam de repetir fotos de outras lojas (só Feira e Penafiel ainda repetem).
- v3 (v4.18): nas Reviews, abrir e fechar um grupo (New, In review, etc.) passa a expandir e recolher as linhas, em vez de as fazer aparecer com fade.
- v3 (v4.17): ao clicar num campo de data, os números deixam de ficar destacados a azul.
- v3 (v4.16): subidas e descidas passam a seta e valor pequenos no canto superior do número (verde quando é bom, vermelho quando é mau, cinzento quando é neutro), em vez de pílulas; na Visão geral, na lista de lojas e no resumo de cada loja.
- v3 (v4.15): faixa da Visão geral com uma imagem larga (2800 px) feita para ela, nítida em ecrãs retina; no telemóvel, escurecida por igual para os números se lerem.
- v3 (v4.14): mais vida aos componentes. Visão geral abre com uma faixa com foto da loja e os números principais; blocos de números tingidos pelo significado (1–2★ rosa, avaliações verde, rating âmbar); página da loja com foto de capa, marco e números por cima; fotos das lojas no bloco Stores, nos alertas e nas Latest reviews; ícones de tema com cor própria. A versão anterior fica no ramo `versao-4.13`.
- v3 (v4.13): o texto "Google reviews" ao lado do logótipo Colibri passa ao logótipo Google Reviews.
- v3 (v4.12): a lista de lojas deixa de ter scroll próprio (só a página faz scroll). Em ecrãs médios esconde o tema e o nome do gestor; abaixo de 900px cada loja passa a cartão. O mapa tema × loja cabe no telemóvel sem scroll lateral.
- v3 (v4.11): campos de data abrem o calendário ao clicar em qualquer ponto. Lista de lojas: autoestrada passa a texto (A1, km 48, sentido) para a foto respirar; números maiores, descida/subida em pílula, estrela no rating, barra de resposta, "N open" em pílula e tema com nº de avaliações.
- v3 (v4.10): na lista de lojas, a foto passa a fundo da coluna Store, escurecida à esquerda para o nome se ler e a desvanecer para branco; sai a miniatura.
- v3 (v4.8): logótipo mais pequeno, ao lado de "Google reviews", com a mesma altura da barra de cima para as linhas alinharem.
- v3 (v4.7): novas fotos dos gestores, cada uma com o seu cenário, roupa, pose e expressão, recortadas centradas no rosto.
- v3 (v4.4): o "km x" das lojas passa a marco quilométrico, como na estrada: autoestrada em azul em cima e km em branco por baixo (lista de lojas e página da loja).
- v3 (v4.3): visual de alta fidelidade. Fundo quase branco com cartões brancos de filete fino; escala tipográfica fechada (Noto Sans e Noto Sans Display, do DS Grupo Brisa) com títulos de bloco iguais; número de 1–2 estrelas em destaque; gráficos com grelhas e eixos mais leves e tooltips brancos; placa azul da autoestrada nas lojas; "Synced today, 02:14" no topo; estados vazios com ação (limpar filtros) e aviso quando os gráficos não carregam. A versão anterior fica no ramo `versao-4.1`.
- v3: Arrange sai do meio dos filtros e passa a um botão de ícone depois de Export; ao organizar aparece uma barra própria com Reset order e Done.
- v3 (v4.0): o protótipo passa a ser a vista do MVP, só com avaliações Google das 35 lojas. Cases passa a Reviews (`#/reviews`) e Service areas a Stores (`#/stores`); os endereços antigos continuam a funcionar. "Complaints" passa a "1–2 star reviews". Jira, Facebook e Instagram ficam em Sources como "Later phase".
- v3: dados de exemplo com 35 lojas, três anos de histórico (dez 2023 a nov 2026), autor em iniciais e avaliações em várias línguas.

### Adicionado
- v3 (v4.9): fotos das lojas (do site da Colibri) na página de cada loja e em miniatura na lista. Aveiras, Santarém, Pombal, Antuã, Grândola e Barcelos têm foto própria; as outras usam uma foto de outra loja sem o nome à vista, assinalada como ilustrativa.
- v3 (v4.6): fotos dos 35 gestores de loja (pessoas fictícias, geradas por IA) em `assets/gestores/`, na lista de lojas, na página da loja e em Reviews; as iniciais ficam por baixo caso a foto não carregue.
- v3 (v4.5): pesquisa por nome no menu de lojas (Overview e Reviews), sem ligar a acentos; os campos de "Custom dates" entram e saem com uma animação curta (respeita reduzir movimento).
- v3 (v4.4): "Custom dates" no período, para escolher um dia ou um intervalo (de/até). Compara com o mesmo número de dias antes; sem comparação quando o intervalo anterior cai antes de dezembro de 2023.
- v3: página Alerts com as regras do MVP (1–2 estrelas; descida de nota) e os alertas dos últimos 30 dias.
- v3: tradução das avaliações com "Show original", e bloco "Read by AI" (tema, sentimento, língua) no painel da avaliação.
- v3: perfis por equipa (Customer, Operations, Marketing, Management) com ordem da Visão geral própria.
- v3: período "Last 3 years", filtros por estrelas e língua, e "No reply after 3 days" em To handle.
- v3: gráficos da Visão geral revistos pelo tipo de dado. Rating Google e What changed com eixo marcado e período sombreado; colunas de reclamações com valor ao passar o rato; contagens na legenda das fontes e nas áreas; taxa de resposta no gráfico de respostas.
- v3: "What customers say" passa a "Latest comments" (os três comentários mais recentes, de qualquer sentimento). Comentários e título de What changed na letra sem serifa da interface, sem aspas decorativas.
- v3: ícone de casa de banho no tema Restrooms.
- v3: um só sistema de cor. Verde Colibri nos dados e na navegação, rosa na marca e na ação principal. Logótipo recortado e maior.
- v3: Visão geral só com análise. O sinal passa a "What changed" a toda a largura e a voz do cliente a três citações lado a lado; "To handle" passa para o topo de Cases e filtra a tabela.
- v3: variações a verde quando são boas e a vermelho quando são más; rosa Colibri só na marca e na ação principal; aviso de dados fictícios retirado do ecrã.

### Corrigido
- v3: o bloco que se arrasta em Arrange já não fica transparente.
- v3: Stores, Replies by month e Topics passam a ter cartão como os outros blocos.
- v3: os alertas contam dias inteiros, por isso dão o mesmo número em qualquer fuso horário e depois da mudança para a hora de inverno.
- v3: o gráfico "Replies by month" ocupa a altura toda do bloco e acaba alinhado com Service areas e Topics.
- v3: a página ocupa toda a largura do ecrã (sem bloco branco à direita).

### Adicionado
- v3: em Sources, o que a API de cada plataforma permite tirar, o que é preciso para ligar e o que não está disponível.
- v3: pesquisa, filtros (autoestrada, serviço, casos por tratar) e ordenação em Service areas.
- v3: exportar a Visão geral para PowerPoint editável (PptxGenJS 3.12, MIT, em `prototipos/v3/js/vendor/`).
- v3: interface em inglês (textos, dados de exemplo e endereços `#/overview`, `#/cases`, `#/sources`).
- v3: menus próprios nos filtros (padrão W3C ARIA select-only combobox) em vez da lista do browser.
- v3: última atividade em cartões com botão View e filtro por fonte; avisos verdes com visto e vermelhos com cruz.
- v3: ecrã de carregamento com o colibri, só durante carregamento real.
- v3: blocos da Visão geral reorganizáveis a arrastar, com ordem guardada no browser.
- Protótipo v3 com navegação lateral, casos, fichas das áreas de serviço e fontes (`prototipos/v3/`). A página inicial do GitHub Pages abre esta versão.
- Protótipo v2 da interface de resultados e comentários (`prototipos/v2/`).
- Logótipos SVG das fontes (Google, Jira, Facebook, Instagram) em `app/assets/icones/fontes/`.
- Estrutura inicial do repositório: app, documentação, dados de exemplo, protótipos e testes.
- Draft visual v1 do ecrã de feedback (`prototipos/draft-v1/`).
