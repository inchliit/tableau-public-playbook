# Data files

| File | Used in | Rows | Source | Licence |
|---|---|---|---|---|
| `product_catalog.csv` | Workshop 3 | 11 | Made up for this project | CC BY 4.0 |
| `vendor_prices.csv` | Workshop 3 | 264 | Made up for this project | CC BY 4.0 |
| `world_tourism.csv` | Workshop 11 | 1,085 | World Bank, World Development Indicators | CC BY 4.0 |

**Superstore isn't here** because it belongs to Tableau. Get it from Tableau's [sample data page](https://public.tableau.com/app/learn/sample-data).

## Made-up files

The vendors, items and prices aren't real. The category column is called `Category Name` in one file and `Product Group` in the other on purpose, so you can practise matching them.

## World Bank file

217 economies, 2015 to 2019. These years come before travel stopped in 2020.

| Column | World Bank indicator |
|---|---|
| Population Total | [SP.POP.TOTL](https://data.worldbank.org/indicator/SP.POP.TOTL) |
| Population Urban | [SP.URB.TOTL](https://data.worldbank.org/indicator/SP.URB.TOTL) |
| Population 65+ (% of total) | [SP.POP.65UP.TO.ZS](https://data.worldbank.org/indicator/SP.POP.65UP.TO.ZS) |
| Tourism Outbound (US$) | [ST.INT.XPND.CD](https://data.worldbank.org/indicator/ST.INT.XPND.CD) |

Changes made: the four indicators were combined into one table, regional totals were left out, and columns were renamed. Blank cells are missing at the source. Downloaded in December 2026.

Credit: World Bank, World Development Indicators, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Rebuild the files

```
python tools/build_data.py            # the made-up files
python tools/build_data.py --world    # also download the World Bank file
```
