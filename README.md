# Estrutura Clara V7.4 — pacote completo GitHub Pages

Publique o conteúdo na raiz. Abra V7.3 e gere o cenário para salvar parâmetros. Abra V7.4 e clique GERAR COMPARAÇÃO V7.4. Compare as seis alternativas idealizadas, com recálculo do peso próprio e reações. Seleção local por massa e triagem elástica; não é dimensionamento normativo. Mantém geometria e apoios; redução de vãos não implementada. Seções e lábios assumidos (75×40×15, 100×50×17, 150×50×20, espessura 1,90 mm), sem catálogo. Mudança de altura de seção exige compatibilização geométrica. Não aplicar cargas ao concreto. Guarde backups localmente; não publique JSON privado. NÃO EXECUTAR.

# Estrutura Clara V7.3 — pacote completo GitHub Pages

Extraia e publique todos os arquivos na raiz, mantendo backup JSON local. V7.3 acrescenta cenários uniformes de sobrecarga e vento com coeficientes fornecidos, não cálculo normativo completo. Exemplo didático é fictício. Não altera elementos do concreto. Não executar.

# Estrutura Clara V7.2 — pacote completo GitHub Pages

Extraia o ZIP e envie o conteúdo à raiz do repositório. Configure Pages: main / (root). Preserve o backup JSON local e importe-o se necessário; não publique backups privados. Plantas e dados incorporados no site são públicos.

V7.2: comparação preliminar de perfis simples e duplos com peso adicional. Não equivale à verificação normativa ou autorização de execução.

# Estrutura Clara V7.1 — GitHub Pages

Estudo preliminar; não é projeto liberado para execução.

## Publicar sem comandos
1. Extraia o ZIP no Windows (botão direito > Extrair tudo).
2. No repositório GitHub, selecione Adicionar arquivo > Carregar arquivos.
3. Abra a pasta extraída e arraste todos os arquivos e a pasta auditoria, não a pasta externa nem o ZIP. O index.html deve estar na raiz do repositório. Inclua .nojekyll se estiver visível.
4. Confirme em Commit changes (Confirmar alterações).
5. Em Settings (Configurações) > Pages, selecione Deploy from a branch, branch main (ou a branch padrão do repositório), pasta /(root), e Save.
6. Aguarde a publicação e clique em Visit site. As próximas alterações nessa branch serão publicadas automaticamente.

## Dados e privacidade
Este pacote mantém o código e os recursos da versão V6.9 e acrescenta o estudo V7.0, incluindo a planta e os dados de exemplo já incorporados ao código. Não publique se esses dados ou plantas forem confidenciais. O repositório público torna os arquivos acessíveis a terceiros. Os backups históricos e scripts de teste foram retirados do pacote de publicação, não do seu ZIP original. Guarde os backups JSON localmente e importe no novo endereço caso necessário; localStorage não migra entre domínios.

## V7.0
Importe localmente o backup estrutura-clara-backup-V69(1).json (não publique o JSON). Abra V7.0 e gere o estudo. O modelo não transfere cargas ao concreto nem aprova perfis.

## V7.1
Mantenha a V7.0 disponível. Importe o backup local V7.0 ou use os dados já salvos no navegador. Selecione GERAR ESTUDO OTIMIZADO V7.1. Não publique a memória JSON do usuário. Eixos sobrepostos são unidos, conservando as áreas tributárias e todos os apoios geométricos. Propriedades brutas do U enrijecido calculadas por linha média idealizada, sem raios de dobra. Q, fy e W não foram presumidos; W, se informado, é um cenário vertical uniforme isolado. Não é verificação normativa; não executar. Testes numéricos realizados com a memória V7.0 enviada. Teste de interface bloqueado pelo ambiente do navegador.

# V8.0 — Central consolidada

1. Publique todos os arquivos na raiz, preservando o backup JSON local. Atualize com Ctrl+F5. A central V8.0 fica no topo.
2. Clique GERAR ESTUDO CONSOLIDADO V8.0. Se faltarem parâmetros, salve na V7.3. Os cenários didáticos NÃO representam ações reais da obra.
3. A central compara as seções V7.4, calcula envoltórias verticais indicativas, reações de base e incrementos em vigas e pilares por pórtico linear, mantendo o cadastro intacto. O cálculo não soma automaticamente as cargas anteriores: evita duplicação.
4. Exporta memória JSON, quantitativos CSV, planta de eixos DXF em metros e relatório imprimível (salvar como PDF no navegador). Os módulos anteriores de formas, armaduras, quantitativos e CAD permanecem acessíveis; seus resultados não incorporam a cobertura. DWG nativo não implementado.
5. Capacidades e fatores de combinações podem ser informados em JSON, sem valores fictícios de resistência. A central não determina capacidades normativas automaticamente. Comparações isoladas não são aprovação. Ações por zonas, estabilidade local/distorcional/global, flexão biaxial/torção, contraventamentos, ligações, ancoragens completas, concreto, fundações e sondagem local continuam pendentes. Engenheiro responsável e ART necessários. NÃO EXECUTAR.
6. Os arquivos públicos existentes da V7.4 foram preservados. Não publique arquivos privados de memória ou backup. Nenhum backup novo foi incorporado ao pacote.

## V8.1 — resistência e ligações condicionais (estudo preliminar)
- Mantém todos os módulos e o armazenamento local da V8.0. Exporte backup antes de atualizar.
- No painel V8.1, gere verificações; para reproduzir os testes, use o cenário fictício V7.3 e o botão de fatores fictícios V8.1. Não é uma combinação normativa.
- MRD (NBR 14762:2010, Anexo C): flexão simples e compressão centrada com esforços críticos elásticos externos; cisalhamento de alma com largura plana, espessura e kv fornecidos. Fonte e identificação por trecho obrigatórias. Perfil composto não calculado. Interação quadrática M/V é triagem; não há verificação de flexocompressão ou torção.
- Ancoragens: resistências de cálculo externas por modo de ruptura, demandas do grupo e componentes horizontais/momentos externas por combinação. Triagem linear e comparação de compressão isolada. Não calcula geometria de chapa, chumbadores ou soldas, nem verifica concreto/armaduras.
- Diagonais: tração de barra articulada entre base e topo de pontaletes a partir de força horizontal externa; não dimensiona o sistema global nem calcula vento horizontal. Nenhum novo esforço é aplicado ao cadastro.
- Exporte modelo JSON de parâmetros, preencha com laudos/catálogo/análise de estabilidade, importe e gere novamente. PDF disponível por impressão do navegador.
- Testes Node: dados EC74 (163 trechos, 74 bases), fatores fictícios, cálculo com entradas sintéticas, rejeição de dados incoerentes e preservação do modelo. Sintaxe JavaScript verificada; interface em navegador não testada.
- Referências técnicas: ABNT NBR 14762:2010 (consultar exemplar vigente); UFRGS https://lume.ufrgs.br/bitstream/handle/10183/56599/000859743.pdf ; UFES https://engenhariacivil.ufes.br/sites/engenhariacivil.ufes.br/files/field/anexo/dimensionamento_de_pisos_mistos_de_aco_e_concreto_considerando_estado-limite_de_vibracao_excessiva_ao_caminhar_humano.pdf .
- NÃO EXECUTAR: faltam dados reais, análise global, ligações, ancoragem no concreto, solo e validação profissional com ART.

## V8.2 — Estabilidade lateral e ancoragens (triagem)

Abra a seção no início do site. Carregue o exemplo fictício ou informe E, ν, K, fy, área ideal de diagonal, força horizontal X/Y, número de chumbadores e tensão de triagem do aço. Para casos não fictícios, registre as combinações manuais na V8.1 e confirme o cenário V7.3. O módulo usa o projeto ativo; não carrega o JSON de teste nem altera as armaduras. Pode salvar apenas os parâmetros da V8.2 no backup local. Exporte a memória JSON e as forças das diagonais CSV. 

- Euler flexural ideal nos dois eixos dos pontaletes, placas isoladas em compressão uniforme (k=4 alma e k=0,43 aba sem lábio), tensão bruta; não substituem cargas críticas acopladas do MRD.
- Candidatos de contraventamento vertical em X entre pontaletes adjacentes sobre eixos de vigas de concreto; triangulação das faces delimitadas pelos eixos metálicos existentes. Todos os candidatos são ativados simultaneamente; não é solução mínima, não verifica interferências nem conexões físicas.
- Malha lateral 2 DOF por nó, barras articuladas com rigidez axial bilateral, deslocamento vertical impedido, bases fixas e distribuição horizontal igual por nó. Teste de pivôs de Cholesky, bloqueio de mecanismos e cálculo de forças axiais/resíduo. Não é análise espacial completa, de segunda ordem, flambagem ou modelo de tirantes só à tração. Os esforços adicionais não são aplicados ao concreto.
- Chumbadores: área de aço necessária apenas por tração vertical centrada, com tensão indicada e divisão uniforme entre 2 ou 4 chumbadores. O diâmetro é candidato de triagem (áreas de rosca métrica usuais), não é seleção de produto. Não verifica profundidade, cone, bordas, grupo, interação, cisalhamento, chapa, solda ou forças laterais. Não executar.
- Cenário fictício de teste EC74: 163 trechos, 74 bases, 161 nós, 166 diagonais verticais e 154 no plano; 72 pivôs pequenos sem diagonais, zero com todas as candidatas. Equilíbrio linear verificado nos quatro sentidos com 5 kN hipotéticos; não implica aprovação. Aços e forças fictícios. Teste do navegador local bloqueado pelo ambiente.

## V9.0 — Central de emissão de pranchas (estudo preliminar)

- Use **GERAR TODAS AS PRANCHAS** no topo da página. A central usa o cadastro ativo, sem aplicar as reações da cobertura ao concreto nem alterar armaduras.
- Seleção individual e exportação SVG; impressão de todas as pranchas em PDF A0 paisagem (sem margens ou cabeçalhos, ajuste à página, cotas a conferir); DXF separado de concreto (mm) e cobertura (m); memória e backup JSON.
- A cobertura é emitida sem as diagonais adicionais candidatas da V8.2, como hipótese solicitada. Isso NÃO comprova estabilidade. A V8.2 permanece acessível para comparar alternativas. Platibanda não equivale a travamento; não se atribui resistência ao EPS.
- Os quantitativos de concreto são geométricos brutos (lajes EPS sem desconto de vazios) e o aço reto inferior é parcial; não constituem lista de compras. Os perfis são candidatos, comprimentos de eixo, sem chapas, ligações, chumbadores ou diagonais.
- A geração não substitui a verificação normativa, os dados reais de vento, aço, ancoragens, estabilidade, fundações/solo e validação por engenheiro responsável com ART. Não executar. Os resultados fictícios continuam marcados como tais. Nenhum DWG nativo é gerado.
- Caso a cobertura não possa ser calculada, a central indica o motivo e só permite exportar as pranchas de concreto; não inventa resultados.

## V9.1 — Estúdio interativo de diagramas e CAD

- No topo, selecione o modelo e a combinação, clique em CALCULAR E VISUALIZAR. O pórtico EC50 oferece N, Vy, Vz, My, Mz e T em eixos locais; o modelo linear EC2 oferece M, V e flecha D em G+Q nominal. A planta seleciona a barra por clique ou teclado; use o filtro para distinguir vigas e baldrames coincidentes, zoom, arraste e tela cheia. O cursor indica valores amostrados, não extremos analíticos exatos.
- DXF do diagrama selecionado em mm no eixo longitudinal; escala gráfica das ordenadas indicada no arquivo. Exportação também SVG e CSV. Os botões CAD de concreto/cobertura acionam a central V9.0 e baixam DXF com unidades originais (mm/m). As pranchas anteriores foram preservadas.
- Nenhuma modificação no cadastro nem aplicação automática das cargas de cobertura. Os gráficos usam os motores existentes, não uma nova validação normativa. Não há diagramas metálicos completos nem DWG nativo; o CAD de cobertura continua disponível. NÃO EXECUTAR.
- Teste local Chromium com scripts do pacote incorporados e modelo EC81: 69 barras no pórtico, 78 barras no modelo linear, seleção de elementos, cursor, zoom, exportações DXF/SVG/CSV, concreto e cobertura. DXF lidos e auditados por ezdxf sem erros ou reparos. Navegação HTTP local bloqueada; publicação GitHub não testada.

## V9.2 — Recalcular seções em lote
- Painel no topo: 14 × 30 cm (vigas) e 14 × 40 cm (baldrames) predefinidos. Clique APLICAR SEÇÕES E RECALCULAR e confirme. Não altera o projeto salvo na simples abertura; permite desfazer enquanto o cadastro não for alterado. Exporte backup antes de aplicar. A memória revisada do projeto enviada separadamente não deve ser publicada no GitHub.
- Calcula peso próprio, esforços gravitacionais pelo pórtico 3D para vigas e modelo linear para baldrames, flecha linear elástica bruta, volume de concreto, reações parciais e propostas de armadura em uma camada. Mantém cargas adicionais, pilares, lajes, sapatas e armaduras anteriores, inclusive travas V33/V39. Invalida confirmação de cisalhamento nas seções alteradas. Não aplica novas armaduras automaticamente.
- A largura reduzida exige revisão dos arranjos. Propostas parciais usam o espaçamento mínimo configurado, agregado cadastrado, hipótese CA-50 inclusive estribos, flexão simples e cortante vertical; não contemplam ancoragem, fissuração, torção, flexocompressão, vento, solo, cargas novas de cobertura ou estabilidade normativa. As reações históricas cadastradas em pilares/sapatas não são sobrescritas. Pranchas/CAD com armaduras antigas são para revisão, NÃO EXECUTAR.
- Teste com modelo EC81: 78 barras, 78 arranjos antigos incompatíveis com espaçamento de estudo, 78 propostas parciais de uma camada, equilíbrio numérico do pórtico; volumes de vigas e baldrames 20,82375 → 9,0699 m³. Teste de navegador local com scripts incorporados: aplicação, recálculo, diagramas, 21 pranchas, download DXF e desfazer sem erros JS. Publicação online não testada.

## V9.3 — Pilares 14 × 30 cm
A seção V9.3 permite aplicar dimensões de vigas, baldrames e pilares ao cadastro ativo, com confirmação e desfazer. Valores iniciais: V 14 × 30, B 14 × 40, P 14 × 30 (largura X, altura Y no modelo). Coordenadas, alturas dos pilares, armaduras e cargas adicionais históricas são preservadas. A tabela de pilares exibe solicitações gravitacionais de primeira ordem multiplicadas por γn (NBR 6118:2023, 13.2.3, seção excepcional; mínimo 14 cm e 360 cm²). Para 14 cm, γn=1,25. O mesmo fator é aplicado à triagem seccional do módulo V5.7, sem alterar cargas do pórtico nem reações de serviço. A esbeltez usa k=1 apenas como hipótese. Não é verificação de segunda ordem, momentos mínimos, vento, ligações, fundações ou liberação para execução. Os modelos anteriores continuam disponíveis. Backup atualizado e memória são entregues separadamente, para não publicar dados novos no repositório.

## V9.4 — Triagem complementar dos pilares
Após aplicar as seções no painel V9.3, clique VERIFICAR PILARES — ESTUDO. O painel calcula as solicitações gravitacionais majoradas por γn, esbeltez nos dois eixos, cargas críticas de Euler com rigidez reduzida hipotética, envelope simultâneo de excentricidades mínimas e amplificação elástica 1/(1−N/NE). Não é método normativo de segunda ordem. Candidatos de armadura pelo equilíbrio seccional EC57, verificação geométrica de espaçamento e taxa de aço. Hipóteses iniciais: cobrimento 30 mm, estribo CA-50 6,3 mm, k=1 e EI/EIg=0,5; confirmar em projeto. Não aplica armaduras ao cadastro ou às pranchas. Teste Node com EC93: 30 candidatos, equilíbrio numérico e modelo inalterado. Não contempla vento, novas cargas de cobertura, fluência, estabilidade global, interação com cisalhamento/torção, detalhamento de ligações/ancoragem e fundações. NÃO EXECUTAR. Exportação JSON local. Não publicar backups privados.

## V9.5 — ligações viga-pilar e dobras (estudo)
- Painel GERAR DETALHES DE ENCASTRAMENTO / DOBRAS: identifica as duas extremidades das vigas aéreas apoiadas em pilares, com seção nominal, eixo, continuidade geométrica possível e armaduras cadastradas. Apoios indiretos ou geometria incompleta são listados como pendências.
- Esquemas de gancho de 90 graus são ilustrativos e SEM ESCALA DE MONTAGEM; não são geometria real de fabricação, não dimensionam raio, ponta reta, comprimento de ancoragem, emenda ou confinamento, nem validam engaste. Não representam uma gaiola simultânea. Não executar. Os conflitos de espaçamento são sinalizados sem alterar armaduras.
- Exportações próprias DXF, SVG e JSON. As folhas são incorporadas automaticamente ao CAD de concreto e à central de pranchas. O DXF contém linhas e textos editáveis; as dimensões nominais constam nas etiquetas, os ganchos são esquemáticos. Não usar a régua CAD para dimensionar as dobras.
- Teste com o backup EC94 local: 78 extremidades, 5 folhas; DXF isolado e integrado auditados com ezdxf sem erros ou correções. Os dados privados do backup não estão incluídos no ZIP. Nenhuma geometria ou armadura do projeto é alterada.

## V9.6 — Reconciliação das cargas e revisão integrada / dobras no CAD
- No painel superior clique RECALCULAR E CONFERIR. A reconciliação compara a distribuição histórica de laje maciça com a distribuição unidirecional EPS conforme parâmetros e direções já confirmados no cadastro. Se a origem das cargas não for reconciliada, bloqueia a substituição. A coincidência numérica não prova a ausência de outras cargas. A aplicação exige confirmação explícita, permite desfazer enquanto não houver alterações e preserva travas de armadura.
- No cenário de Águas Lindas: G de lajes 418,024 → 259,463 kN; Q 144,146 kN mantida; direções EPS redistribuem as cargas entre vigas. 76 propostas de uma camada (flexão/cortante preliminares), V33 e V39 preservadas e com espaçamento pendente. Peso próprio das vigas recalculado. Nenhuma nova carga de cobertura, parede ou vento incluída automaticamente. Pilares e fundações não redimensionados pelo botão de aplicação. O relatório lista interferências de fundações e incompatibilidade de altura da cobertura. Não aprova a solução nem verifica todos os ELU/ELS.
- CAD de concreto: dobras simbólicas nas duas extremidades das barras isoladas N1/N2 de vigas e baldrames, camada ESQUEMAS, sem escala de montagem e sem comprimento de corte, raio ou comprimento de ancoragem dimensionado. O desenho de elevação mantém a reta indicativa; os detalhes separados V9.5 são preservados. Não usar para fabricação. Exporta DXF, memória e backup candidato. Os dados específicos do backup não são adicionados ao ZIP público.
- Testes numéricos: reconciliação, balanço, preservação do cadastro original, bloqueio de origem desconhecida, reaplicação das cargas EPS, 76 propostas e 2 travas. Teste de navegador não realizado. Não executar sem verificação integral, dados reais e responsável técnico com ART.

## V9.7 — Estúdio reutilizável, comparação de seções e ancoragens
- Padrões locais editáveis de seções, materiais e parâmetros; exportação/importação JSON. Criação de projeto vazio e lançamento por coordenadas. PDF como referência visual local, sem extração automática. CAD: DXF ASCII, entidades LINE 2D, seleção de layers de eixos, unidade explícita e tolerância de união; prévia antes de substituir o projeto. DWG deve ser convertido para DXF. Não importar contornos como eixos; conferir nós, apoios e cargas manualmente. Nenhum dado novo do projeto anterior é herdado.
- Alteração individual ou por tipo de seção; comparação anterior/atual no mesmo cenário. Limites de referência positivos e negativos por elemento, esforço, modelo e combinação, informados com fonte; ausência de limite sinalizada. Flecha linear nominal usa alvo L/divisor cadastrado, não flecha normativa final. Limites de esforços não são capacidades automáticas. Após alteração do modelo, referências incompatíveis são invalidadas. CAD do diagrama inclui linhas de referência, quando informadas. Mantém exportação DXF das pranchas anteriores.
- Ancoragem: triagem sob tensão plena para CA-50 nervurado e C20–C50, boa/má aderência, sem redução por gancho; profundidade nominal do apoio e projeção reta estimada, não comprimento efetivo de ancoragem. Baldrames exigem confirmação da geometria real da fundação. Não dimensiona ganchos, emendas, confinamento ou resistência dos nós; não autoriza fabricação. No backup EC96: 156 extremidades, 312 grupos abaixo da referência reta; 8 grupos com conflito de espaçamento (V33/V39). Exporta memória JSON/CSV. Referência NBR 6118:2023, itens 9.3/9.4; edição/emendas vigentes devem ser confirmadas pelo responsável.
- Teste local Chromium com scripts incorporados: cadastro vazio, lançamento manual, DXF de eixos, edição de seção, comparação gráfica, limites nos seis esforços do pórtico e três diagramas do modelo linear, exportação DXF, painel de ancoragem e CSV. DXF de diagrama auditado por ezdxf sem erros nem correções. Publicação online não testada. NÃO EXECUTAR sem dimensionamento e revisão técnica integral com ART.
- Complemento de ancoragem: painel SOLUÇÕES DE ANCORAGEM POR EXTREMIDADE. Sugere continuidade nominal compatível ou estudo de gancho/apoio; apresenta diâmetro interno e ponta reta mínimos de referência para CA-50 e comparação condicional de comprimento necessário a partir da força governante e geometria informadas pelo responsável. Sem uso de comprimento vertical/arco como projeção horizontal; sem aprovação automática. Registro local associado ao modelo, invalidado se alterado. No backup EC96: 312 grupos, 130 com continuidade nominal compatível (144 alinhados), 8 conflitos de espaçamento, nenhum com força governante e geometria real confirmadas. Teste local Chromium: cadastro, comparação e exclusão de um grupo fictício, sem erros JS; teste Node de invalidação por mudança no modelo. Não altera armaduras, não gera comprimentos de corte, não valida ancoragem ou resistência dos nós. NÃO EXECUTAR. Referências devem ser conferidas no texto normativo consolidado vigente.

## V9.8 — Armaduras em até duas camadas
- Usa a geometria calculada automaticamente em cortes CAD e na triagem de ancoragem. Preserva quantidades, bitolas, seções, cargas e travas. A V33 e a V39 ficam 2+2 por face no backup EPS candidato V9.6.
- O painel RECALCULAR CAMADAS E CONFERIR calcula a altura útil pelo centroide, resistência à flexão simples com compatibilidade de deformações (sem contribuição do aço comprimido), e estribos candidatos para cortante vertical isolado, no cenário gravitacional existente. Compara o espaçamento cadastrado ao candidato, sem alterar travas. A hipótese dos estribos de dois ramos CA-50 requer confirmação. As verificações legadas de uma camada continuam históricas.
- As marcas N1A/B e N2A/B aparecem nos desenhos de barras em camadas; as dobras permanecem simbólicas. Não constitui lista de corte. Não há aprovação de ancoragem, torção, interação N-M, ELS, vento, solo ou estabilidade.
- Abra seu backup local, não publique dados particulares no GitHub. Testes numéricos em Node e auditoria DXF com ezdxf; navegador local bloqueado. NÃO EXECUTAR sem validação do engenheiro e ART.
