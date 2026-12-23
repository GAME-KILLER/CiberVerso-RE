# CiberVerso

Repositório de lançamentos do CiberVerso, um motor para jogos de
cartas: a parte do "game" é feita pelo jogador — cartas,
personagens, status e regras são criados por quem joga.

**Versão atual: 2.0.0** (Windows e Android)

## Download

Baixe na página de lançamentos:
https://github.com/GAME-KILLER/CiberVerso-RE/releases

- **Windows** — `CiberVerso-Setup-2.0.0.exe`
- **Android** — `CiberVerso-2.0.0.apk`

Depois de instalado, o próprio jogo avisa e baixa as atualizações
novas.

## O que este repositório serve

Além dos instaladores, este repo hospeda os arquivos que o jogo
baixa e confere ao abrir:

- **`assets/`** — imagens, fontes, vídeos e demais assets do jogo.
- **`manifest.json`** — lista dos assets com tamanho e hash, usada
  pelo jogo para validar e reparar os arquivos locais.
- **`config.json`** — configuração remota lida pelo jogo.
- **`changelog.json`** — histórico de novidades de cada versão,
  exibido dentro do jogo.
