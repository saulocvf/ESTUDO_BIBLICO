# Estudo Bíblico (PWA)

App de estudo bíblico para jovens e adultos: Bíblia completa (Bíblia Livre), 16 estudos, notas, leitura por voz e apoio via Pix. Funciona no iPhone (Safari), Android e computador, e pode ser instalado na tela de início.

## Estrutura
- `index.html` — o app inteiro (arquivo único)
- `sw.js` — service worker (cache offline e áudio compatível com Safari)
- `manifest.webmanifest` e `icons/` — instalação como app
- `audio/` — vozes dos estudos (faber, cadu, jeff)
- `.nojekyll` — necessário no GitHub Pages

## Publicar no GitHub Pages
```bash
git init
git add .
git commit -m "Estudo Bíblico PWA"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/estudo-biblico.git
git push -u origin main
```
Depois: **Settings → Pages → Deploy from a branch → main / (root)**. O endereço será `https://SEU_USUARIO.github.io/estudo-biblico/`.

## Publicar no Render
New → Static Site → escolha o repositório → Publish Directory: `.` (deixe o build command vazio).

## Instalar no iPhone
Abra o endereço no Safari → Compartilhar → Adicionar à Tela de Início.

## Atualizar
Troque os arquivos e aumente `VERSAO` em `sw.js` (ex.: `eb-app-v2.2`), senão os celulares podem continuar na versão antiga. Os áudios baixados são mantidos.

## Créditos
Texto bíblico: Bíblia Livre (CC BY 3.0 BR). Vozes: Piper (pt_BR faber, cadu, jeff, CC0).
50.755.954/0001-82 - Copyright 2026
