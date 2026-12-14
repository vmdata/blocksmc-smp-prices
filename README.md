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

## price changes

Every run of the daily scrape (`prices-daily.timer` on the `core` host)
rewrites this section from `price-changes.json` and only commits when at least
one price actually moved.

<!-- price-changes:start -->
prices were last checked on **2026-12-14** (previous full check: 2026-12-12).

| day | changed | up | down | median |
| --- | ---: | ---: | ---: | ---: |
| 2026-12-14 | 1,402 | 850 | 552 | +10% |

### 2026-12-14

- 1,402 of 1,402 priced items changed (850 up, 552 down, median +10%)
- 104 items still have no price, 0 new and 0 gone since 2026-12-12

| biggest rises | 2026-12-12 | 2026-12-14 |
| --- | ---: | ---: |
| Conduit | 0.55 | 1,355.2 |
| Netherite Spear | 5.5 | 1,361.25 |
| Exposed Copper | 0.55 | 32.67 |
| Oxidized Copper | 0.55 | 32.67 |
| Waxed Copper Block | 0.55 | 32.67 |

| biggest falls | 2026-12-12 | 2026-12-14 |
| --- | ---: | ---: |
| Mushroom Stem | 4.4 | 0.06 |
| Dragon Breath | 330 | 6.05 |
| Prismarine Bricks | 99 | 2.42 |
| Nether Wart Block | 89.1 | 2.42 |
| Lime Dye | 2.2 | 0.06 |

the full one-to-one list is the last commit touching `items.json` (`git log -p -1 -- items.json`).
<!-- price-changes:end -->

## no price

104 items have no price, mostly spawn eggs and technical blocks such as air,
barrier, bedrock, the command blocks, jigsaw, light, structure block, spawner
and player head.

## colours

the theme passes wcag aa for every text and background pair: the lowest text
ratio is 5.71:1 where 4.5:1 is required.

