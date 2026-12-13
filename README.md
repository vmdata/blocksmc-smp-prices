# blocksmc smp item prices

item prices for the blocksmc smp, covering the full item list.

**site:** https://vmdata.github.io/blocksmc-smp-prices/

- 1,506 items
- 1,402 with a price
- 104 with no price
- checked on 2026-12-14

## site

`index.html` is one page that loads `items.json` and `icons.json`. it has

- search by item name or id
- filter: all items, with a price, without a price
- sort by item name or by price, both directions
- a stack of 64 column
- dark theme, large text, keyboard support (`/` to search, `Esc` to clear)

no build step and no server: github pages serves the folder as it is.

## files

| file | what |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | the site |
| `icons.json` | item icon path for each item |
| `img/` | the item icons, about 250 KB in total |
| `items.json` | alphabetical |
| `items.high_to_low.json` | most valuable first |
| `items.low_to_high.json` | least valuable first |

all three price files have the same 1,506 entries, only the order changes.

## format

```json
{
  "minecraft:stone": {
    "name": "Stone",
    "worth": 0.3,
    "supported": true,
    "last_checked": "2026-12-14"
  }
}
```

- `name` - item name
- `worth` - price of one item, before tax
- `supported` - false when there is no price, `worth` is then `0`
- `last_checked` - day the price was checked

## top 10

| item | worth |
| --- | ---: |
| Elytra | 42,350 |
| Mace | 24,201.21 |
| Heavy Core | 24,200 |
| Netherite Block | 11,325.6 |
| Enchanted Golden Apple | 6,050 |
| Beacon | 3,630 |
| Nether Star | 3,630 |
| Netherite Chestplate | 2,081.2 |
| Netherite Leggings | 1,978.35 |
| Netherite Helmet | 1,772.65 |

## price changes (2026-12-12 → 2026-12-14)

1,402 prices changed, 104 items still have no price, and no item gained or lost a
price. 850 went up and 552 went down; the median move was +10%, and 691 items
(about half the catalogue) moved by exactly ×1.1 (`0.55 → 0.61`, `5.5 → 6.05`),
which is the most common change by far.

| biggest rises | 2026-12-12 | 2026-12-14 |
| --- | ---: | ---: |
| Conduit | 0.55 | 1,355.2 |
| Netherite Spear | 5.5 | 1,361.25 |
| Waxed Copper Block | 0.55 | 32.67 |
| Weathered Copper | 0.55 | 32.67 |
| Oxidized Copper | 0.55 | 32.67 |
| Exposed Copper | 0.55 | 32.67 |

| biggest falls | 2026-12-12 | 2026-12-14 |
| --- | ---: | ---: |
| Mushroom Stem | 4.4 | 0.06 |
| Dragon Breath | 330 | 6.05 |
| Prismarine Bricks | 99 | 2.42 |
| Nether Wart Block | 89.1 | 2.42 |
| Orange Tulip | 2.2 | 0.06 |
| Red Tulip | 2.2 | 0.06 |

| biggest moves in dollars | 2026-12-12 | 2026-12-14 | change |
| --- | ---: | ---: | ---: |
| Elytra | 38,500 | 42,350 | +3,850 |
| Heavy Core | 22,000 | 24,200 | +2,200 |
| Netherite Spear | 5.5 | 1,361.25 | +1,355.75 |
| Conduit | 0.55 | 1,355.2 | +1,354.65 |
| Enchanted Golden Apple | 5,500 | 6,050 | +550 |
| Mace | 27,500 | 24,201.21 | −3,298.79 |
| Trident | 2,750 | 302.5 | −2,447.5 |
| Beacon | 5,500 | 3,630 | −1,870 |
| Wither Skeleton Skull | 1,650 | 121 | −1,529 |
| Emerald Block | 792 | 32.67 | −759.33 |

Every 2026-12-14 value above, plus `stone`, `cobblestone`, `diamond`, `mace` and
`trident`, was re-read from the server by hand after the run and matched. The
full one-to-one list is the diff between the two data commits:

```
git diff 1cfff22 72d0331 -- items.json
```

(GitHub's web view puts that file behind "load diff": 2,909 of its 9,039 lines
changed, which is over the size it renders inline.)

## no price

104 items have no price, mostly spawn eggs and technical blocks such as air,
barrier, bedrock, the command blocks, jigsaw, light, structure block, spawner
and player head.

## colours

the theme passes wcag aa for every text and background pair: the lowest text
ratio is 5.71:1 where 4.5:1 is required.

