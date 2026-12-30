# Registro de verificação — v1.0

- 6 testes automatizados de lógica em Node.js: passaram (datas inválidas/passadas, noites mínimas, limites, bloqueios, capacidade, taxas, cupom, catálogo).
- Chromium headless: 23 rotas HTML carregadas em larguras 1440, 768, 390 e 320 px; sem overflow horizontal detectado, sem erros de JavaScript não tratados e sem requisição local HTTP com erro nos ensaios.
- Teste funcional em navegador: home e cards; calendário; busca Urubici (4 resultados); filtro preço máximo; 5 fotos na Bento grid; Fancybox; favoritos; cupom; checkout de ponta a ponta; consulta do código; login demo e painel; PT/EN/ES; menu e mapa mobile.
- O mapa testou a posição dos pins, interação e fallback de tiles deliberadamente indisponíveis. A disponibilidade da cartografia externa depende da internet/provedor; não foi certificada em produção.
- Foram inspecionadas capturas de desktop e mobile. Os testes não substituem a homologação em dispositivos físicos, acessibilidade integral, gateways ou APIs reais.
