# CiberVerso-RE
Releases do CiberVerso

Repo público de distribuição e assets. O código vive no repo
privado `CiberVerso`; aqui ficam:

- **Releases `v<versão>-rc`** — publicadas manualmente pelos
  builds 1 e 4 do workflow `ciberverso-release.yml` do repo
  fonte (reorganização de 2026-12-23; nenhum build dispara
  sozinho):
  - Build 1 (Windows): `CiberVerso-Setup-<versão>.exe` +
    `.exe.blockmap` + `latest.yml` — canal do `electron-updater`.
  - Build 4 (Android + Windows): o conjunto Windows acima + um
    `CiberVerso-<versão>.apk` assinado com `digest` sha256 na API
    — é dele que o update in-app do Android baixa (download
    travado no pop-up + prompt de instalação).
  - Rodar o build 1 **depois** do build 4 na mesma versão
    remove o APK da release (a poda tira tudo fora do conjunto
    só-Windows): o canal Android daquela versão some até o
    build 4 rodar de novo.
  - Linux (`.deb`) e APK de teste **não** vêm para cá: são
    Releases internas do próprio repo fonte.
- **`config.json` / `manifest.json` / `changelog.json` /
  `assets/`** — config remota, manifest de assets e changelog
  lidos pelo app; publicados pelo `release-re.sh` **antes** de a
  release do app sair do rascunho.
