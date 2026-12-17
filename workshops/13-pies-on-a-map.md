# Workshop 13: Pie charts on a map

**Goal:** put a small pie chart on every state and province to show who buys there.

**Use:** `superstore-starter.twbx`

## The situation

A regional manager wants one map that answers two things: how big is each state, and which kind of customer makes up its sales?

## Build it

1. Double-click **Country/Region**, then **State/Province**. Set the mark type to **Map**. (If the map says "unknown" in a corner, Country/Region is missing from **Detail**.)
2. Drag **Region** to **Color**.
3. Hold **Ctrl** (Mac: **Command**) and drag the **Latitude (generated)** pill on Rows to the right, so there are two. You get two maps.
4. On the Marks card, open the **second** Latitude section. Set its mark type to **Pie** and remove **Region** from it.
5. Drag **Segment** to **Color** and **Sales** to **Size** in that same section. Then click **Color > Edit Colors…**, choose **Seattle Grays** from the palette list, click **Assign Palette** and then **OK**. Grey slices don't blend into the region colours. The first few palettes in the list use the same blue and orange as the map.
6. Right-click the **Sales** pill and choose **Quick Table Calculation > Percent of Total**.
7. Right-click the second Latitude pill on Rows and choose **Dual Axis**. The pies now sit on the map.
8. Click **Size** and make the pies larger.
9. Name the sheet `State-wise Segment Analysis` and save.

![Map of the US and Canada coloured by region with a pie chart on each state](../images/13.png)

The pies in the picture have the default colours and the default size.

## Questions

1. Which state or province has the biggest share of all sales?
2. What is the profit ratio for the Corporate segment in New York?

**Hint for question 1:** on a new sheet, put State/Province on Rows and Sales on Columns, then use Percent of Total and sort.

**Hint for question 2:** drag Profit Ratio to **Tooltip** in the pie section, then hover over the Corporate slice of New York's pie.

## Good to know

- **A state needs its country.** Tableau can't place "Ontario" or "Texas" on a map until it knows the country.
- People read pies on maps slowly, and small states are hard to compare. Use them for a first look, and a bar chart when the numbers matter.
- Canadian sales are small, so those pies are tiny. To show only the United States, drag **Country/Region** to **Filters**.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/13) · [All workshops](../README.md#workshops) · Next: [Measure Names and Values](14-measure-names-and-values.md)
