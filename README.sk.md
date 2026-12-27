![Logo](https://raw.githubusercontent.com/stanogustafik/garden-well-ha-lovelace-card/main/docs/logo.png)

# Karta Garden Well

[English version](README.md)

Karta na nástenku Home Assistantu pre studne, nádrže na dažďovú vodu a čerpadlá. Ukazuje rez záhradou so živými hladinami a prietokmi, vysvetľuje, prečo je čerpadlo zapnuté alebo vypnuté, a umožňuje ladiť čerpanie.

![Karta so studňou, nádržou a bežiacimi čerpadlami](docs/card.png)

Karta potrebuje [integráciu Well Management](https://github.com/stanogustafik/Well-management-HA-custom-integration), ktorá všetko meria a rozhoduje.

## Inštalácia

Potrebuje Home Assistant 2025.7 alebo novší.

1. Nainštalujte integráciu a pridajte do nej svoj zdroj vody.
2. V HACS otvorte ponuku, zvoľte **Vlastné repozitáre** a pridajte tento repozitár ako **Nástenku** (Dashboard).
3. Nainštalujte **Garden Well Card** a obnovte prehliadač.
4. Upravte nástenku, zvoľte **Pridať kartu** a vyberte **Garden Well Card**.

Systémy si karta nájde sama a nakreslí studňu, studňu s nádržou alebo nádrž na dažďovú vodu.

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
type: custom:garden-well-card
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

V tom istom balíku je druhá karta, **Garden Irrigation Card**. Ukazuje a mení týždenný plán závlahy z integrácie.

![Karta závlahy s týždenným plánom](docs/irrigation.png)

1. V integrácii zvoľte zmenu konfigurácie, pridajte zavlažovače a ventily a zapnite **Závlahu**.
2. Na nástenku pridajte kartu **Garden Irrigation Card**.

```yaml
type: custom:garden-irrigation-card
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
- Karta je v angličtine a slovenčine a riadi sa jazykom a témou Home Assistantu.

Plány a súvislosti sú v [návrhu](docs/DESIGN.md) (v angličtine).

## Vývoj

Karta nemá žiadny build. Testy spustíte cez `npm test`.
