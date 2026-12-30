# Hostyou × Atlas — front-end de demonstração | v1.0

Protótipo autoral e reutilizável de uma plataforma de hospedagens premium entre serra e mar. Desenvolvido para prospecção comercial, **não para receber reservas de verdade**.

## Como abrir

Extraia a pasta `hostyou` do ZIP. No VS Code, abra a pasta e use a extensão Live Server sobre `index.html`, ou rode:

```bash
cd hostyou
python -m http.server 8000
```

Abra http://localhost:8000. No Windows, se necessário, use `py -m http.server 8000`. A versão atual inclui um bundle clássico e funciona também em navegadores que permitem abrir os arquivos locais. Recomendamos o Live Server para armazenamento e navegação consistentes entre páginas. O projeto não precisa de npm install para rodar e as bibliotecas JS, CSS, fontes e fotografias são locais. A base cartográfica OpenStreetMap depende de internet.

## Demonstração sugerida

1. Explore a home, os tipos de acomodação e os destinos.
2. Escolha Urubici, duas noites futuras disponíveis e dois hóspedes. O calendário bloqueia dias anteriores e indisponíveis, conforme o imóvel, com antecedência/cutoff no fuso de São Paulo.
3. Filtre e ordene os resultados, navegue pelas fotos e pelos marcadores de preço. No celular, alterne lista/mapa.
4. Abra uma acomodação, use a galeria de cinco fotos, favoritos e compartilhamento.
5. Escolha duas noites disponíveis e aplique **HOSTYOU10** (10% de desconto sobre diárias, sem desconto na limpeza).
6. Faça o checkout em modo demo. Use os dados fictícios pré-preenchidos e escolha Pix, cartão ou PayPal. Não há cobrança nem coleta de informações financeiras.
7. Copie o localizador HY-DEMO-… e consulte com sobrenome **Demo**, na mesma aba/sessão.
8. Entre no painel com os dados fictícios pré-preenchidos (demo@example.com / Demo1234). Veja a reserva simulada e os favoritos. Não existe autenticação real.
9. Alterne os idiomas Português / English / Español; experimente os cuidados de privacidade e a versão mobile.

## Estrutura editável

- `index.html`: home; `explorar.html`: resultados; páginas próprias de imóveis e destinos.
- `checkout.html`, `login.html`, `cadastro.html`, `recuperar.html`, `conta.html`, `minha-reserva.html`, `favoritos.html`, `sobre.html`, `termos.html`.
- `js/config.js`: marca e parâmetros de operação demonstrativa. Não use segredos neste arquivo. O contato assistido permanece em demonstração até aprovação.
- `js/data.js`: catálogo fictício, destinos, fotos, comodidades, tipos e experiências. Os endereços são aproximados.
- `js/locale.js` e `js/app.js`: localização PT/EN/ES, componentes e rotas.
- `js/booking.js`: regras simuladas de datas, bloqueios, diárias, cupom, favoritos e reservas da sessão.
- `css/main.css`: tokens de cor, tipografia, componentes, layouts e responsividade.
- `assets/`: fotos WebP, logo fornecida, fonte DM Sans, bibliotecas locais e licenças.
- `docs/`: créditos das fotos, briefing e checklist de evolução.
- `tests/`: verificações de lógica de reserva; com Node.js 20+ rode `npm test` (sem instalação de dependências).

## Bibliotecas

Flatpickr (4.6.13), Swiper (11.2.10), Leaflet (1.9.4), Fancybox (5.0.36), Lucide (0.468) e DM Sans. Consulte `assets/vendor/licenses/`. **Fancybox v5 precisa de licença adequada para uso comercial**: confira os termos do fornecedor em https://fancyapps.com/pricing/ antes de publicar/usar comercialmente. A demonstração não concede uma licença de produção. Leaflet usa tiles OSM com atribuição e, em implantação, deve ser configurado com um serviço de mapas e política de uso apropriada ao tráfego.

## Ressalvas essenciais

- O conteúdo é ilustrativo: nomes, preços, disponibilidade, notas, avaliações, regras e fotos NÃO representam inventário confirmado da Hostyou. As fotos são de banco de imagens; consulte `docs/CREDITOS-IMAGENS.md`.
- As datas indisponíveis são simuladas e relativas ao dia atual; o demo bloqueia inclusive a seleção de checkout num dia bloqueado (regra de calendário conservadora). A disponibilidade real fica para o motor.
- A reserva é individual. O checkout, login, cadastro, recuperação, consulta e painel não têm backend; favoritos ficam no armazenamento local, conta/reservas ficam na sessão. Não use dados pessoais reais.
- Experiências são prévias futuras. A comparação de preços ilustra a interface, sem inventar valores de terceiros. A reserva por WhatsApp demonstra a modalidade assistida, mas não dispara mensagens reais nesta configuração.
- Sem integração Stays, Booking, Airbnb, Expedia, gateways, PMS, analytics, login real ou inventário simultâneo. A operação definitiva exige API autorizada e validação no servidor.
- SEO inicial: títulos e descrições por página, Open Graph, idioma, headings, rotas, alt, WebP e lazy load; demo propositalmente noindex. Canonical, hreflang, sitemap de produção e renderização indexável precisam do domínio, conteúdo autorizado e arquitetura definitivos. Não publicar este catálogo fictício como inventário real.

## Atualização V1.1
- Animação inicial limitada a menos de 2,1 segundos, inclusive em falha do JavaScript.
- Script clássico `js/app.bundle.js` gerado a partir dos módulos editáveis; para recompilar após alterações, rode `npm run build`.
- Proteção contra armazenamento indisponível durante a execução.
- Prévia oficial privada: https://hostyou-atlas-preview.grassybeach5.chatgpt.site
