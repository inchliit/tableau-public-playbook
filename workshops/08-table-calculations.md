# Workshop 8: Table calculations

**Goal:** compare each quarter with two averages: its own year's, and all years'.

**Use:** `superstore-starter.twbx`

## The situation

An analyst is asked whether a quarter was good. That depends on what you compare it with, so they want both comparisons side by side.

## Build it

1. Create a calculated field named `This Year Avg Difference`:

   ```
   SUM([Quantity]) - WINDOW_AVG(SUM([Quantity]))
   ```

2. Create another named `All Years Avg Difference` with **the same formula**. The difference between them comes in step 5.
3. Drag **Order Date** to **Columns**. Click the **+** on the pill to add quarters.
4. Drag **This Year Avg Difference**, **All Years Avg Difference** and **Quantity** to **Rows**. Set the mark type to **Bar** and turn on labels.
5. Tell each one what to average over. Right-click the pill and choose **Compute Using**:
   - **This Year Avg Difference**: **Pane (across)**
   - **All Years Avg Difference**: **Table (across)**
6. Name the sheet `Quarterly Sales Average` and save.

![Three rows of quarterly bars comparing the two differences](../images/08.png)

## Questions

1. In the first year, how far was Q4 above its own year's average? And above the all-years average?
2. Which quarter is furthest above its own year's average?
3. Before you look: if sales grow every year, which comparison makes a late Q4 look better?

## Good to know

- A **table calculation** works on the numbers already in the chart. A **pane** is one box in the grid, which here is one year.
- **The formula alone doesn't decide the result.** `WINDOW_AVG(x)` and `WINDOW_AVG(x, FIRST(), LAST())` mean the same thing. If both rows of your chart are identical, check **Compute Using**.
- **Try this:** drag **Category** to **Color**. Each category is now compared with its own average, so the labels change.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/8) · [All workshops](../README.md#workshops) · Next: [Scatter plots and motion](09-scatter-and-motion.md)
