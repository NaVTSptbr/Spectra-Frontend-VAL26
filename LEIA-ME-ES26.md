# Spectra Frontend · E-SERGIPANO 2026 (Valorant)

Cópia do front-end **nobiiVAL/Spectra-Frontend-VAL26** com **apenas as cores** trocadas para a identidade do E-Sergipano 2026.
Fontes, layout, tamanhos, animações e lógica são os mesmos do original.

## Paleta aplicada (tema claro)

| Uso | Cor |
|---|---|
| Placas da HUD | `#FFFFFF` Branco |
| Fundos secundários / vidro | `#EEF0F8` Claro |
| Texto principal e ícones (armas, habilidades, créditos, escudos, spike) | `#05060F` Tinta |
| Texto secundário / rótulos | Tinta 55% |
| Destaques, faixas, MVP, mapa, "vencedor" | `#0C15AE` Azul ES |
| Bordas e divisórias | Filete `rgba(12,21,174,.15)` |
| **Defensores** | `#0C15AE` Azul ES (secundária `#2A34D0`) |
| **Atacantes** | `#FFB300` Amarelo ES (secundária `#FFC233`, escudo/créditos `#E6A100`) |
| Ultimate pronta | anel e brilho Amarelo ES |

As cores de time continuam **por lado** (trocam no intervalo), como no original.
Texto que fica direto sobre a imagem do jogo, sem placa (modo minimal, nome de mapa sobre a foto), continua branco para ser legível.

## Onde mudar as cores depois

- `src/styles.css` → bloco `@theme` (tokens `--color-es-*` e cores de atacante/defensor) e regras de ícones no fim do arquivo.
- `public/assets/config/config.json` e `src/app/shared/config.ts` → cores de atacante/defensor usadas em tempo real.
- No Docker, o `config.json` montado em `./config` sobrescreve o padrão: use os valores acima.

```json
"attackerColorPrimary": "#FFB300",
"attackerColorSecondary": "#FFC233",
"attackerColorShieldCurrency": "#E6A100",
"defenderColorPrimary": "#0C15AE",
"defenderColorSecondary": "#2A34D0",
"defenderColorShieldCurrency": "#0C15AE"
```

## Rodar

```
npm install
npm start            # http://localhost:4200
```

Telas de teste com dados falsos (para conferir sem jogo):
`/testing`, `/testing/minimal`, `/testing/agent-select`, `/testing/mapban`, `/testing/team-breakdown`, `/testing/map-breakdown`, `/testing/listen-in`.

Telas de produção (as que entram no OBS): `/overlay`, `/overlay/minimal`, `/agent-select`, `/mapban`, `/mapban-fs`, `/team-breakdown`, `/map-breakdown`, `/timeout`, `/playercams`, `/playercams-alt`, `/toast`, `/roundwinbox`, `/listen-in`, `/autoswitch`.

`src/environments/environment.dev.ts` foi incluído (o repositório original não traz, e sem ele o `npm start` não sobe).

## Imagens

- `public/assets/misc/backdrop.png` (fundo padrão do banner de fim de round) foi recolorido para o claro da marca.
- Logos de time, patrocinador e torneio vêm da controladora do Spectra; troque lá pelos logos `es26-*-color`.

A pasta `comparativo/` tem o antes e depois de cada tela.
