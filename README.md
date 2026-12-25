# VYYOR. — site institucional

Site estático (HTML5, CSS3 e JavaScript puro) da VYYOR., empresa de soluções digitais para empresas e profissionais, publicado no GitHub Pages em `https://vyyor.com`.

## Estrutura

```text
.
├── index.html
├── privacidade.html
├── 404.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── manifest.webmanifest
├── .nojekyll
├── css/style.css
├── js/main.js
└── assets
    ├── fonts/inter-latin-wght-normal.woff2
    ├── fonts/OFL.txt
    ├── img/ (favicon.ico, favicon.svg, favicon-32x32.png, apple-touch-icon.png, icon-192.png, icon-512.png, icon-maskable-512.png, og.jpg, hero-poster.jpg)
    └── vdo/main_video.mp4
```

- `index.html`: página principal (hero com vídeo de fundo, seções de como funciona, recursos, diferenciais e soluções).
- `assets/pdf/` (opcional): pasta para os PDFs comerciais dos planos. Os cards em `index.html` já têm links `Conhecer mais detalhes` com `hidden` apontando para `assets/pdf/plano-landing.pdf`, `plano-presence.pdf`, `plano-growth.pdf`, `plano-starter.pdf` e `plano-enterprise.pdf`; ao adicionar cada PDF, remova o atributo `hidden` do respectivo link.
- `privacidade.html`: Política de Privacidade (modelo, revisar com profissional jurídico).
- `404.html`: página de erro no mesmo visual. Usa caminhos a partir da raiz (`/css/...`), o que funciona em domínio próprio; se for publicado em subpasta do GitHub Pages, ajuste esses caminhos ou remova o `CNAME`.
- `.nojekyll`: impede o processamento pelo Jekyll e publica os arquivos exatamente como estão.
- `css/style.css`: estilos, fonte Inter local (via `@font-face`), modo claro/escuro e regras de acessibilidade.
- `js/main.js`: menu, tema, animações de scroll e controle do vídeo (pausa com `prefers-reduced-motion`, economia de dados e fora da tela).
- `assets/fonts`: fonte Inter (subset latino, licença SIL OFL 1.1 em `OFL.txt`), sem requisições ao Google Fonts.
- `assets/img`: ícones, imagem Open Graph (`og.jpg`, 1200×630) e poster do vídeo (`hero-poster.jpg`, 1600×900).
- `assets/vdo/main_video.mp4`: vídeo de fundo (1280×720, sem áudio, 4,4 MB).

## Como publicar no GitHub Pages

1. Crie um repositório e envie o conteúdo desta pasta para a branch `main`.
2. No GitHub, abra **Settings → Pages** e escolha **Deploy from a branch**: branch `main`, pasta `/ (root)`.
3. Em **Custom domain**, informe `vyyor.com` e salve (o arquivo `CNAME` já contém esse valor).
4. No painel de DNS do domínio, configure:
   - registros `A` para `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`;
   - registros `AAAA` para `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`;
   - registro `CNAME` para `www` apontando para `SEU-USUARIO.github.io`.
   Confirme os valores atuais na documentação do GitHub Pages antes de salvar.
5. Aguarde a verificação do domínio, marque **Enforce HTTPS** e, se quiser usar `https://www.vyyor.com`, ative também o redirecionamento de `www` para o domínio principal (o canonical e o `sitemap.xml` usam `https://vyyor.com`).
6. Envie o `sitemap.xml` no Google Search Console (e no Bing Webmaster Tools, se desejar).

Para testar localmente, basta abrir `index.html` no navegador ou servir a pasta com `npx serve .` / `python -m http.server`.

## Onde o domínio aparece

O domínio oficial já está aplicado em todo o projeto (`vyyor.com`, sem `www`). Se ele mudar, procure e substitua `vyyor.com` em:

- `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image` e JSON-LD;
- `privacidade.html`: `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD e o link do site no fim do texto;
- `robots.txt` (linha `Sitemap`), `sitemap.xml` (`<loc>`) e `CNAME`.

O `manifest.webmanifest` usa caminhos relativos (`./`), então não precisa de alteração.

## Observações

- **Vídeo:** o arquivo original tinha 84,7 MB (1920×1080, 130 s, com áudio). Foi recompactado para 1280×720, sem áudio, com `faststart`, ficando com 4,4 MB; o original foi movido para `../main_video_original_1080p.mp4` (fora desta pasta). O hero tem `poster`, `preload="none"` e fallback de imagem no CSS.
- **Sem JavaScript:** o conteúdo continua visível; a classe `js` só é adicionada quando o JavaScript roda.
- **Cursor decorativo:** uma bola branca com `mix-blend-mode: difference` acompanha o mouse, cresce levemente sobre links e botões e fica oculta em telas touch, na impressão e com `prefers-reduced-motion`. Ela tem `pointer-events: none` e `aria-hidden="true"`, então não interfere em cliques, teclado ou leitores de tela.
- **LGPD:** a Política de Privacidade é um modelo e precisa ser revisada por um profissional jurídico. O site não usa cookies nem analytics e não envia dados ao Google Fonts (fonte local).
- **Se um dia usar cookies ou analytics:** será necessário atualizar a Política de Privacidade, avaliar base legal e consentimento para cookies não essenciais (com opção de recusa), incluir um aviso/banner de cookies se aplicável, revisar transferências internacionais (por exemplo, Google Analytics) e configurações de retenção. Valide a abordagem com o jurídico e, se usar ferramentas do Google, verifique os requisitos de consentimento aplicáveis.
- **Não há comentários** em HTML, CSS ou JS, conforme solicitado.
