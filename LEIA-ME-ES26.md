# Spectra Frontend · E-SERGIPANO 2026 (Valorant)

Fork do **nobiiVAL/Spectra-Frontend-VAL26** com a identidade do E-Sergipano 2026.
Só as cores mudaram: formato, fontes, animações e lógica são os do NobI.

- `master`: **versão escura (oficial)**. Os fundos são os do NobI, que casam com o relógio do jogo; só os destaques trocam.
- `es26-claro`: variação clara, guardada como alternativa.

## Cores (versão escura)

| Uso | Cor |
|---|---|
| Defensores | `#3B46F2` (azul ES clareado para ler no escuro), secundária `#5D67FF` |
| Atacantes | `#FFB300` Amarelo ES, escudo/créditos `#FFC233` |
| Faixas, MVP, mapa | `#0C15AE` Azul ES / `#3B46F2` |
| Detalhes, ultimate, "vencedor" | `#FFB300` Amarelo ES |
| Round Win | mesmo formato do NobI, fundo com a rajada de cortes a 55° da marca (`public/assets/misc/backdrop.png`) |

Onde ficam: `src/styles.css` (bloco `@theme`), `src/app/shared/config.ts` e `public/assets/config/config.json`.
No Docker, o `config.json` montado em `./config` sobrescreve o padrão. Use estes valores:

```json
"attackerColorPrimary": "#FFB300",
"attackerColorSecondary": "#FFB300",
"attackerColorShieldCurrency": "#FFC233",
"defenderColorPrimary": "#3B46F2",
"defenderColorSecondary": "#5D67FF",
"defenderColorShieldCurrency": "#5D67FF"
```

## Atualizar com o NobI

No GitHub, clique em **Sync fork** (botão acima da lista de arquivos). As mudanças dele entram, e as nossas cores ficam.
Se aparecer conflito, normalmente é numa linha de cor: mantenha a nossa.

## Rodar no PC

Copie `src/environments/environment.ts` para `src/environments/environment.dev.ts` (o repositório original não traz esse arquivo), depois rode:

```
npm install
npm start          # http://localhost:4200
```

Telas de teste: `/testing`, `/testing/minimal`, `/testing/agent-select`, `/testing/mapban`, `/testing/team-breakdown`, `/testing/map-breakdown`.
No OBS: `/overlay?groupCode=SEU_CODIGO` (e `/agent-select`, `/mapban`, `/team-breakdown`, `/map-breakdown`, `/timeout`, `/roundwinbox`... com o mesmo `?groupCode=`).
