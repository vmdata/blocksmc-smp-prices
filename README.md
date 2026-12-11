# blocksmc smp item prices

item prices for the blocksmc smp, covering the full item list.

**site:** https://vmdata.github.io/blocksmc-smp-prices/

- 1,506 items
- 1,402 with a price
- 104 with no price
- checked on 2026-12-12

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
    "worth": 0.55,
    "supported": true,
    "last_checked": "2026-12-12"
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
| Elytra | 38,500 |
| Mace | 27,500 |
| Heavy Core | 22,000 |
| Netherite Block | 11,880 |
| Beacon | 5,500 |
| Enchanted Golden Apple | 5,500 |
| Nether Star | 3,300 |
| Trident | 2,750 |
| Netherite Chestplate | 2,068 |
| Netherite Leggings | 1,974.5 |

## no price

104 items have no price, mostly spawn eggs and technical blocks such as air,
barrier, bedrock, the command blocks, jigsaw, light, structure block, spawner
and player head.

## colours

the theme passes wcag aa for every text and background pair: the lowest text
ratio is 5.71:1 where 4.5:1 is required.

