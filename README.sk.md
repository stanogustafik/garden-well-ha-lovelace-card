# Karta Garden Well

[English version](README.md)

Karta na nástenku Home Assistantu pre studne, čerpadlá a nádrže. Ukazuje rez záhradou so živými hladinami a prietokmi, vysvetľuje, prečo je čerpadlo zapnuté alebo vypnuté, a umožňuje ladiť čerpanie.

![Karta so studňou, nádržou a bežiacimi čerpadlami](docs/card.png)

Karta potrebuje [integráciu Well Management](https://github.com/stanogustafik/Well-management-HA-custom-integration), ktorá všetko meria a rozhoduje.

## Inštalácia

Potrebuje Home Assistant 2025.7 alebo novší.

1. Nainštalujte integráciu a pridajte do nej nádrž a studňu.
2. V HACS otvorte ponuku, zvoľte **Vlastné repozitáre** a pridajte tento repozitár ako **Nástenku** (Dashboard).
3. Nainštalujte **Garden Well Card** a obnovte prehliadač.
4. Upravte nástenku, zvoľte **Pridať kartu** a vyberte **Garden Well Card**.

Studne si karta nájde sama.

## Možnosti

Všetky možnosti sú aj vo vizuálnom editore.

| Možnosť | Predvolené | Popis |
| --- | --- | --- |
| `title` | Záhrada | Nadpis karty |
| `devices` | všetky studne | ID zariadení studní, ktoré sa majú zobraziť |
| `sensors` | žiadne | Entity pod nadpisom, napríklad teplota, vlhkosť pôdy alebo dážď |
| `show_settings` | `true` | Zobraziť zbaliteľné nastavenia |

```yaml
type: custom:garden-well-card
title: Záhrada
sensors:
  - sensor.garden_temperature
  - sensor.soil_moisture
  - binary_sensor.rain
```

## Dobré vedieť

- Potrubie sa hýbe, len keď tečie voda. Čerpadlo, ktoré je zapnuté, ale nečerpá, má stav „zapnuté, stojí“.
- Ťuknutím na studňu, nádrž alebo čerpadlo otvoríte históriu a podrobnosti.
- Nádrž ukazuje litre, keď ich integrácia pozná, inak plná, čiastočne plná alebo prázdna.
- Karta je v angličtine a slovenčine a riadi sa jazykom a témou Home Assistantu.

Plány a súvislosti sú v [návrhu](docs/DESIGN.md) (v angličtine).

## Vývoj

Karta nemá žiadny build. Testy spustíte cez `npm test`.
