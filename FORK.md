# Fork do Securo (customização Jamboo)

Este repositório é um fork do [Securo](https://github.com/securo-finance/securo), licenciado sob
**AGPL-3.0** (veja `LICENSE`). As alterações em relação ao upstream estão listadas abaixo e também
são distribuídas sob AGPL-3.0.

## O que mudou

| Arquivo | Mudança |
|---|---|
| `frontend/src/pages/download-app.tsx` | Nova página "Baixar o app" com botão para o APK e instruções de instalação |
| `frontend/src/lib/nav-items.ts` | Item de menu **Baixar app** (`/download-app`) |
| `frontend/src/App.tsx` | Rota `/download-app` |
| `frontend/src/locales/pt-BR.json`, `en.json` | Chave `nav.downloadApp` |
| `docker-compose.prod.yml` | Serviço `frontend` passa a ser **buildado** de `./frontend` em vez de usar a imagem pronta do GHCR |

## Deploy

O deploy é feito pelo Coolify a partir deste repositório (Docker Compose, arquivo
`docker-compose.prod.yml`). O domínio é gerenciado pelo Coolify (`docker_compose_domains`).

O APK é publicado separadamente em
[securo-app-dist](https://github.com/edvandersonLisboa/securo-app-dist) (Releases + GitHub Pages).
