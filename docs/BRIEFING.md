# HOSTYOU × ATLAS — Briefing mestre de produto e prospecção
Atualizado em 29/12/2026 | Fase 0: diagnóstico e definição do produto

## Objetivo
Desenvolver uma experiência de descoberta e reserva de hospedagens premium para apresentar à Andressa (Hostyou), com marca, domínio e interface próprios. O produto deverá ser reutilizável para Vem Pra Serra e outras administradoras, com identidade e configurações por cliente. Não confundir o protótipo comercial com um sistema operacional de reservas pronto.

## Diagnóstico verificado
- Home pública: https://hostyou.stays.net/pt/
- Site hospedado em subdomínio Stays, selo Powered by Stays, banner rotativo, formulário de disponibilidade, abas ID/Texto e Minha Reserva, login, favoritos, idioma/moeda, chat, contato e rodapé com Pix/PayPal. Não há vitrine comercial na home observada.
- Teste ao vivo de 01–03/01/2027, 1 hóspede: o calendário bloqueou datas passadas e exigiu intervalo de 2 a 365 noites. Resultado observado: uma cabana em Urubici, R$675/noite (estoque dinâmico; print do usuário mostra duas opções em outro momento). Mapa Google com marcador de preço. Nenhuma reserva criada.
- Detalhe testado: Cabana 3 – Lumberjack, Santa Tereza, Urubici, galeria com 17 imagens, descrição, capacidade 4, 1 quarto, 2 camas, 1 banheiro, regras, comodidades, arredores, localização, formulário, cupom, preço, contato, comparador. Horários exibidos para a cabana: chegada 15h–22h; saída 6h–11h. Não generalizar horários.
- Total exibido para 2 noites: R$1.350. Comparador exibia Airbnb R$1.548, Booking R$1.548, Expedia R$1.298. Não confirmar equivalência de condições; não afirmar sempre mais barato. Botão Reserve já apontava para rota de booking interna; usuário relatou encaminhamento a contato. Checkout final não testado para evitar criar reserva.
- O site atual cumpre funções operacionais, mas não transmite integralmente a curadoria premium nem favorece descoberta espontânea.

## Stays: preços e estratégia
Preços públicos exibidos: Super Anfitrião R$79 + 2%; Profissional R$149 + 1,9%; Administrador R$199 + 1,8%; Agência R$249 + 1,7%. Há preços variáveis por imóveis, planos/contratos e modelos fixo/flexível. API externa R$95/mês; remoção do selo 10% sobre valor base, quando aplicável. Nunca assumir o plano da Hostyou nem prometer economia sem fatura/contrato.
- PMS: propriedades, reservas, hóspedes, calendário, financeiro, operação.
- Channel manager: sincronização de canais (Airbnb, Booking, Expedia, Vrbo etc.), disponibilidade, tarifas, reservas.
- API oficial permite consulta de anúncios, disponibilidade, restrições, cotação, criação e gestão de reservas, conteúdo, hóspedes e cupons. Credenciais devem ficar no servidor. Integração de pagamento depende de gateway e fluxo de confirmação.
- Websites externos podem usar API ou motor externo (conforme plano), mantendo Stays como motor operacional.
- Booking Connectivity exige onboarding e permissões; Airbnb tem parceiros de software autorizados; iCal sincroniza datas com latência e não substitui API completa. Migração independente depende de acesso/autorização e de testes, não apenas programação.
- Vender primeiro autoria do front, marca própria, conversão, SEO, analytics e experiência; apresentar integração híbrida como fase inicial. Independência operacional integral somente após viabilidade de sincronização, custos e migração.

## Direção de arte
- Marca Hostyou (logo enviada pelo usuário). Roxo/magenta como acento: proposta inicial #A126D0 / #7A22B8, fundo #FFFFFF, off-white #F7F6F8, texto #191720; calibrar no logo oficial. Preto profundo em textos, roxo com parcimônia, contraste acessível.
- Tipografia DM Sans (confirmada pelo autor do ViaTours no ThemeForest). Títulos 600–700, corpo 400–500, preços 700. Hierarquia editorial, espaços generosos, cantos arredondados 16–24px, sombras suaves. Não copiar interface de Airbnb, Booking ou ViaTours.
- Fotografia editorial real, com prioridade a fotos autorizadas dos imóveis reais; para demo, banco de imagens licenciado (Unsplash/Pexels/Freepik, checar licença e atribuição por ativo), identificar como ilustrativa. Nada de imagens geradas ou de alegações de que fotos genéricas retratam imóveis reais.
- Destinos: Urubici, Praia do Rosa/Imbituba, Garopaba, demais conforme confirmação.
- Componentes reutilizáveis, marca configurável, textos localizados, fotos e serviços cadastráveis.

## Protótipo frontend: escopo obrigatório e aceite
1. Home: hero com destinos e hospedagens reais/ilustrativas claramente identificadas, busca (destino, check-in, checkout, hóspedes), categorias por tipo, favoritos, destaques, carrosséis, experiências futuras, seção de acolhimento humano e CTA, rodapé contato/termos/privacidade; não esconder catálogo até pesquisa.
2. Resultados: cards com foto/carrossel manual, título, tipo/cidade, características, avaliação apenas demonstrativa ou verificada, favoritos, preço por noite e total com taxas, detalhes/reservar; filtros por faixa, destino, tipo, hóspedes, comodidades, ordenação. Lista/mapa com destaque bidirecional card-pin, toggle mapa no mobile, pins com preços e localização aproximada quando necessário.
3. Detalhe: título, localização, nota verificada, favoritos, compartilhar via Web Share API com fallback copiar link/WhatsApp; galeria desktop 1 grande + 4 menores, botão Ver todas as fotos, Fancybox com agrupamento por ambientes, carrossel mobile; comodidades, camas, regras, localização, política de cancelamento, avaliações, contato pelo WhatsApp; preço claro e painel de reserva sticky, datas e hóspedes, cupom.
4. Jornada: checkout simulável em etapas (resumo, dados, pagamento, confirmação), reserva individual por padrão, carrinho/pre-reserva opcional para itens/experiências; opção reserva assistida WhatsApp. Seletores Pix, cartão e PayPal apenas demonstrativos até integração. Não pedir dados reais de pagamento no protótipo, não comunicar cobrança ou reserva confirmada real.
5. Conta: login, cadastro, recuperar senha, Minha Reserva (código + sobrenome, proteção anti-abuso no backend), área do cliente com favoritas, reservas e status. Frontend demo não autentica usuários de verdade. Avaliação só por hóspede elegível após estadia, validação real é no backend.
6. Idiomas PT-BR padrão, EN e ES; rotas/localização de labels, descrição e formatos, não só menu. BRL inicial; outras moedas opcionais com conversão e limites explícitos.
7. Mobile: navbar responsiva, menu fullscreen, barra inferior opcional (Explorar, Favoritos, Reservas, Conta); CTA sticky na página da hospedagem sem obstruir conteúdo; acessibilidade, teclado, focus visible, alvos confortáveis.
8. Experiências: prévia editorial de adicionais (café da manhã, cavalgada, quadriciclo, passeio de barco, chef, fotos) marcados como futuros/mediante disponibilidade; contratação real em fase posterior.
9. SEO/performance: páginas indexáveis de destino e imóvel, title/description próprios, canonical, hreflang, OG, sitemap, robots, HTML semântico, alt, WebP/AVIF, lazy load e tamanhos responsivos; dados estruturados adequados; rich results VacationRental têm requisitos de elegibilidade do Google. Demo em noindex até aprovação, sem inventar avaliações/reviews. Consentimento de cookies com aceitar/rejeitar/gerenciar; essenciais separados de analytics/marketing.
10. Loader curto com logo (somente enquanto carregando, respeitar reduced motion); skeletons em busca.

## Stack recomendada
- HTML semântico, CSS/SCSS com tokens e módulos ES, Bootstrap 5 opcional para grid/utilitários; estrutura preparada para migração a PHP/MySQL ou framework.
- Flatpickr (range, 2 meses desktop e 1 mobile, locale, minDate, disable; noites mínimas e bloqueios por imóvel; checkout depois do check-in; regra de cutoff baseada no fuso America/Sao_Paulo e configuração do imóvel; validação duplicada no servidor).
- Swiper para carrosséis e galeria mobile; Fancybox para lightbox/categorias (verificar licença comercial da versão escolhida antes de produção).
- Leaflet + tiles licenciados com atribuição para protótipo; Google Maps JS API alternativa em produção com chave restrita, cotas, cobrança e consentimento conforme aplicável.
- Lucide ou alternativa de ícones licenciada, DM Sans, Intl.DateTimeFormat/NumberFormat; localStorage apenas preferências e favoritos demo, sem dados financeiros. Traduções JSON/dicionários e configuração white-label.
- Separar camada de catálogo/availability mock em interfaces fetch. Dados de demo explícitos; API real via backend, não no navegador.

## Back-end real: posteriores fases e riscos
- Entidades: propriedades, unidades, fotos/ambientes, comodidades, calendários/bloqueios, tarifas, hóspedes, reservas, pagamentos, cupons, avaliações, extras, canais, webhooks e logs.
- Revalidar preço/estoque no servidor; cotação com expiração, reserva temporária ou fluxo equivalente suportado pelo motor; evitar vendas simultâneas com controle de concorrência e idempotência; confirmar pagamentos exclusivamente via gateway/webhook verificado; expirar e liberar bloqueios; reconciliação e alertas.
- Definir fonte única de disponibilidade, mapear IDs por canal, monitorar falhas e sincronização; backups, LGPD, controle de acesso, auditoria, limite de tentativas. Nunca armazenar PAN/CVV ou credenciais em JS.
- Comparador real só com fontes autorizadas e condições equivalentes (datas, hóspedes, taxas, cancelamento, moeda), timestamp e disclosure. Sem raspagem improvisada nem preço fictício apresentado como real.
- Gateway Pix/cartão (ex.: Mercado Pago ou outro a definir), PayPal opcional. Custos de transação, estornos, antifraude, impostos e responsabilidades separados.
- Integração Stays fase inicial: obter autorização da cliente, documentação e contrato, validar API, disponibilidade/cotação/booking, piloto e testes de conciliação. Não presumir domínio/conta/credenciais.
- Evolução de PMS próprio: orçar separadamente dashboard gestor/proprietário, financeiro, relatórios, integrações, suporte e migração com operação em paralelo. Manter canais atuais até validação.

## Prospecção e entregáveis
- Apresentar demonstração navegável original e autoral (desktop/mobile) com identidade Hostyou; fotos stock marcadas como demo.
- Oferta A: site autoral/vitrine + WhatsApp, reserva assistida; não substitui PMS.
- Oferta B: site + motor integrado Stays/terceiro, checkout real somente após aprovação e teste; cobrar implantação e manutenção; API e canal são despesas adicionais.
- Oferta C: motor e PMS próprios + sincronização, projeto separado após levantamento. Sem promessa de comissão zero geral ou preço menor que Stays sem comparar escopo/custos.
- Proposta PDF e media kit depois de telas reais validadas, com mockups em proporções reais, antes/depois, diferenciais, escopo, etapas, investimento e exclusões.
- Perguntas à Andressa: número de unidades ativas, fatura e plano Stays, modelo fixo/flexível e fidelidade, volume de reservas, canais ativos, forma de cobrança, necessidade de venda direta ou WhatsApp, domínio, gestão da operação, fotos autorizadas, idiomas, checkout/cancelamentos e necessidades de parceiros.

## Fontes consultadas
- Hostyou: https://hostyou.stays.net/pt/
- Stays preços: https://stays.net/precos/
- Stays financeiro: https://implementacao.stays.net/pt/financeiro
- Stays API FAQ: https://academy.stays.net/pt-BR/support/solutions/articles/36000531215-faq-como-funciona-a-api-aberta-da-stays-e-o-que-e-possivel-fazer-com-ela/
- Stays API: https://stays.net/external-api/
- Stays motor externo: https://onboarding.stays.net/pt-BR/support/solutions/articles/36000318889-como-configurar-o-motor-de-reservas-externo/
- Booking Connectivity: https://developers.booking.com/connectivity/docs
- Airbnb calendários: https://www.airbnb.com/help/article/99
- Airbnb parceiros: https://www.airbnb.com.br/software-partners
- ViaTours: https://creativelayers.net/themes/viatours-html/home-10.html
- Tipografia ViaTours: https://themeforest.net/item/viatours-travel-tour-agency-html-template/48686514
- Google VacationRental: https://developers.google.com/search/docs/appearance/structured-data/vacation-rental?hl=pt-br
