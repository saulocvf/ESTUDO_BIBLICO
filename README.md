# Estudo Bíblico (PWA)

App de estudo bíblico para jovens e adultos: Bíblia completa (Bíblia Livre), 16 estudos, notas, leitura por voz e apoio via Pix. Funciona no iPhone (Safari), Android e computador, e pode ser instalado na tela de início.

## Estrutura
- `index.html` — o app inteiro (arquivo único)
- `sw.js` — service worker (cache offline e áudio compatível com Safari)
- `manifest.webmanifest` e `icons/` — instalação como app
- `audio/` — vozes dos estudos (faber, cadu, jeff)
- `.nojekyll` — necessário no GitHub Pages

## Publicação no GitHub Pages
O deploy é feito automaticamente pelo GitHub Actions a cada atualização da branch `main`.
Na primeira publicação, confirme em **Settings → Pages** que a origem está configurada como **GitHub Actions**. O app fica em:
https://saulocvf.github.io/Estudo_Biblico/

## Publicar no Render
New → Static Site → escolha o repositório → Publish Directory: `.` (deixe o build command vazio).

## Abrir e instalar no iPhone
Abra https://saulocvf.github.io/Estudo_Biblico/ no Safari. Para instalar como app, toque em **Compartilhar → Adicionar à Tela de Início**. O site também pode ser usado diretamente no Safari, sem instalação.

## Atualizar
Troque os arquivos e aumente `VERSAO` em `sw.js` (ex.: `eb-app-v2.2`), senão os celulares podem continuar na versão antiga. Os áudios baixados são mantidos.

## Créditos
Texto bíblico: Bíblia Livre (CC BY 3.0 BR). Vozes: Piper (pt_BR faber, cadu, jeff, CC0).
50.755.954/0001-82 - Copyright 2026
