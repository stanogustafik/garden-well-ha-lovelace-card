<p align="center">
  <img src="docs/logo.png" width="128" alt="Zapny Well Card">
</p>

<h1 align="center">Zapny Well Card</h1>

<p align="center">
  <a href="README.md">English</a> · Slovensky · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <a href="https://github.com/zapny-ha/zapny-well-card/releases"><img src="https://img.shields.io/github/v/release/zapny-ha/zapny-well-card" alt="Vydanie"></a>
</p>

**Zapny Well Card** je karta na nástenku Home Assistantu pre studne, nádrže na dažďovú vodu a čerpadlá. Ukazuje rez záhradou so živými hladinami a prietokmi, vysvetľuje, prečo je čerpadlo zapnuté alebo vypnuté, a umožňuje ladiť čerpanie.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/card-light.png">
  <img src="docs/card.png" width="404" alt="Karta so studňou, nádržou a bežiacimi čerpadlami">
</picture>

Karta potrebuje [integráciu Zapny Well](https://github.com/zapny-ha/zapny-well), ktorá všetko meria a rozhoduje.

## Inštalácia

Potrebuje Home Assistant 2025.7 alebo novší.

1. Nainštalujte integráciu a pridajte do nej svoj zdroj vody.
2. Otvorte **Nastavenia → Marketplace**, zvoľte **Pridať z odkazu** a vložte `https://github.com/zapny-ha/zapny-well-card`.
3. Nainštalujte **Zapny Well Card** a obnovte prehliadač.
4. Upravte nástenku, zvoľte **Pridať kartu** a vyberte **Zapny Well Card**.

V Home Assistante 2026.10 a staršom pridajte ten istý odkaz v HACS cez **Vlastné repozitáre**, typ **Dashboard**.

Systémy si karta nájde sama a nakreslí studňu, studňu s nádržou alebo nádrž na dažďovú vodu.

Nástenky z verzie 0.6 a starších fungujú ďalej: pôvodné typy `custom:garden-well-card` a `custom:garden-irrigation-card` karta stále pozná. Ak zdroje pridávate ručne, súbor sa teraz volá `zapny-well-card.js`.

## Možnosti

Všetky možnosti sú aj vo vizuálnom editore.

| Možnosť | Predvolené | Popis |
| --- | --- | --- |
| `title` | Záhrada | Nadpis karty |
| `devices` | všetky | ID zariadení studní a nádrží, ktoré sa majú zobraziť |
| `sensors` | žiadne | Entity pod nadpisom, napríklad teplota, vlhkosť pôdy alebo dážď |
| `consumers` | z integrácie | Zavlažovače a ventily, ktoré sa majú nakresliť: entity `switch`, `valve` alebo `input_boolean` |
| `consumer_tap` | `toggle` | Čo urobí ťuknutie na spotrebič: `toggle` ho otvorí alebo zatvorí, `details` zobrazí podrobnosti |
| `settings` | `basic` | `none` (žiadne), `basic` (režim čerpania a ignorovanie podozrivého snímača) alebo `all` (aj hladiny, oddych a riadenie) |

```yaml
type: custom:zapny-well-card
title: Záhrada
sensors:
  - sensor.garden_temperature
  - sensor.soil_moisture
  - binary_sensor.rain
consumers:
  - switch.lawn
  - valve.hedge
```

Osvedčí sa mať na bežnej nástenke túto kartu s nastaveniami `basic` a na samostatnej nástenke druhú s `all`. Skrytie nastavení nie je zámok: používatelia môžu entity zmeniť inde v Home Assistante.

## Karta závlahy

V tom istom balíku je druhá karta, **Zapny Irrigation Card**. Ukazuje a mení týždenný plán závlahy z integrácie.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/irrigation-light.png">
  <img src="docs/irrigation.png" width="404" alt="Karta závlahy s týždenným plánom">
</picture>

1. V integrácii zvoľte zmenu konfigurácie, pridajte zavlažovače a ventily a zapnite **Závlahu**.
2. Na nástenku pridajte kartu **Zapny Irrigation Card**.

```yaml
type: custom:zapny-irrigation-card
```

Má dve možnosti: `title` je nadpis a `device` ID zariadenia závlahy, ak ich máte viac.

- Ťuknutím na políčko v týždni program upravíte alebo ten deň vynecháte. Plus pridá deň do programu. Nič sa nezmení, kým neuložíte.
- Každá zóna má poradie a minúty. Podržaním plus alebo mínus sa minúty menia rýchlo, dajú sa aj napísať. Zóny s rovnakým číslom poradia idú naraz.
- Dve slabé zóny môžu pokojne ísť naraz. Ak zóny potrebujú viac vody, než čerpadlo dá, karta upozorní, ale uložiť to dovolí. Potrebuje na to prietok zón, ktorý sa integrácia naučí, a prietok čerpadla, ktorý zadáte v nastaveniach.
- Legenda ukazuje, ktorá farba patrí ktorej zóne. Názvy otvorených zón sú zvýraznené.
- Ak sa dnešný program zastavil alebo nespustil, karta hore napíše prečo.
- Ak zásoba vody možno nevystačí na najbližší program, karta upozorní. Program sa aj tak spustí a zastaví sa, až keď sa voda minie. Zóny, ktoré vodu nedostali, idú nabudúce ako prvé.
- Minulé dni ukazujú litre alebo dôvod, prečo sa nepolievalo.
- Plán vykonáva integrácia, takže karta nemusí byť otvorená.

## Dobré vedieť

- Potrubie sa hýbe, len keď tečie voda. Čerpadlo, ktoré je zapnuté, ale nečerpá, má stav „zapnuté, stojí“.
- Ťuknutím na studňu, nádrž alebo čerpadlo otvoríte históriu a podrobnosti.
- Ťuknutím na zavlažovač alebo ventil ho otvoríte alebo zatvoríte, podržaním zobrazíte podrobnosti. Karta nemá časovač: ventil ostane otvorený, kým ho niečo nezatvorí.
- Otvorený ventil strieka, keď tečie voda. Po minúte bez prietoku zoranžovie.
- Ak voda tečie a žiadny spotrebič nie je otvorený, tečie z kohútika.
- Keď je vody málo, v studni alebo nádrži sčervenie. Kedy to je, rozhoduje integrácia, a pre každú z nich sa dá alarm vypnúť.
- Ak v integrácii zadáte hĺbku studne, kresba je v mierke a ukáže, ako hlboko pod zemou je voda. Predpokladá, že snímač hladiny je na dne.
- Prvých päť spotrebičov vidno vždy, ostatné zobrazí tlačidlo.
- Nádrž ukazuje litre, keď ich integrácia pozná, inak plná, čiastočne plná alebo prázdna.
- Ak si snímače hladiny odporujú, karta označí podozrivý a umožní ho ignorovať, kým ho neopravíte.
- Farbu zvýraznenia zmeníte v téme premennou `zapny-theme-accent`.
- Karta je v angličtine a slovenčine a riadi sa jazykom a témou Home Assistantu.

Plány a súvislosti sú v [návrhu](docs/DESIGN.md) (v angličtine).

## Vývoj

Karta nemá žiadny build. Testy spustíte cez `npm test`.

## Podpora

- Chyby a nápady: [Issues](https://github.com/zapny-ha/zapny-well-card/issues)
- Uveďte verziu Home Assistantu aj doplnku a záznam z **Nastavenia → Systém → Záznamy**.

---
<sub>Zapny je nezávislý projekt, nie je spojený s Home Assistant ani Nabu Casa.</sub>
