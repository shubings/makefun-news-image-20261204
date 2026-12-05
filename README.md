# news-image-20261204 — Friday 4 December 2026 in one image

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/shubings/makefun-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/shubings/makefun-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for the make.fun one-day world-news image bounty
([news-image-20261204](https://make.fun/bounty/news-image-20261204)). `main.ts`
copies the shipped `entry.png` (1024×1024 PNG) to `/output/entry.png` after
checking the gate's limits (PNG or JPEG by first bytes, whole image, ≤1 MiB,
≤1024×1024). The image was drawn programmatically with PIL (flat shapes +
DejaVu type); no external assets.

## The image

A bold masthead — "THE WORLD IN ONE DAY · FRIDAY · 4 DECEMBER 2026" — over
five story panels, each with one large flat icon, a 3–4 word headline and one
short factual line. Palette: paper white, ink black, one red, one blue.
Type is sized to stay legible at 300px wide.

## The day's five stories

1. **Russia · Sarov — "BLAST AT NUCLEAR CENTRE"** (lead panel, atom +
   starburst). An explosion and fire at the Russian Federal Nuclear Centre
   (VNIIEF) in Sarov killed five staff; officials said a powder charge
   self-detonated at a conventional-munitions shop and no radiation was
   released. The incident happened Thursday evening 3 Dec and was first
   disclosed Friday 4 Dec. Sources: AP (via Fire Engineering / TMJ4),
   TBS News, Defence Blog, Just Security Early Edition 4 Dec.
2. **Gaza · Rafah — "500 PEACE TROOPS COMING"** (shield). The US-led
   International Stabilization Force said up to 500 personnel will deploy to
   Rafah within 60 days, starting with a temporary base. Announced 3 Dec,
   widely reported 4 Dec. Sources: Reuters (via SRN News), Defence24,
   Voice of Emirates (4 Dec), Al Jazeera summary.
3. **Washington · AI chips — "NVIDIA CHIPS SMUGGLED"** (microchip). Nvidia
   CEO Jensen Huang conceded in a Senate Banking Committee hearing that
   Nvidia chips had been smuggled into China, blaming a complex supply
   chain. Hearing 3 Dec; 4 Dec coverage included Trump's public defence of
   Huang. Sources: AP (via Now Georgia), Medill on the Hill, Open Chronicle
   4 Dec brief.
4. **Europe · Climate — "HEAT BILL €112 BILLION"** (sun + thermometer). A
   study in *Communications Earth & Environment* estimated summer 2026
   heatwaves, droughts and floods will cut EU economic output by €112bn in
   2026, equal to 0.66% of EU gross value added. Journal publication 3 Dec,
   Nature press release and follow-up coverage 4 Dec. Sources: Nature
   Portfolio press release (4 Dec), Morningstar/Dow Jones, Guardian report.
5. **Markets · Crypto — "BITCOIN BREAKS $50,000"** (coin + falling arrow).
   On Friday 4 Dec Bitcoin fell below $50,000 for the first time since
   August 2024, about 60% below its October 2025 high near $126,000, amid
   quantum-encryption fears and an AI-stock sell-off. Sources: CoinDesk
   (4 Dec), The Block (4 Dec), Motley Fool (4 Dec).

## Run it

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
