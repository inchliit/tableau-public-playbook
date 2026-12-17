# Workshop 17: Dashboard

**Goal:** put three charts on one page, so that clicking one filters the others.

**Use:** `superstore-starter.twbx`

## The situation

An executive has five minutes. They want to see which states earn or lose money, click one, and find out which products are behind it.

## Build it

**Sheet 1: the detail**

1. Drag **Region** and **State/Province** to **Rows**.
2. Drag **Sales**, **Profit** and **Profit Ratio** to **Columns**.
3. On the **All** section of the Marks card, drag **Region** to **Color** and turn on mark labels.
4. Name the sheet `Region and State Analysis`.

**Sheet 2: the map**

5. On a new sheet, double-click **Country/Region**, then **State/Province**.
6. Drag **Sales** to **Color** and **Profit** to **Size**.
7. Name the sheet `Profit by State`.

**Sheet 3: the combination chart**

8. On a new sheet, drag **Sub-Category** to **Columns**, then **Sales** and **Profit** to **Rows**.
9. Right-click the **Profit** pill and choose **Dual Axis**.
10. Right-click the Profit axis on the right and choose **Synchronize Axis**.
11. On the Marks card, set **Sales** to **Bar** and **Profit** to **Line**.
12. In the **All** section, drag **Category** to **Tooltip**.
13. Name the sheet `Sales and Profit by Subcategory`.

**The dashboard**

14. Choose **Dashboard > New Dashboard**. On the left, click the box under **Size**, change **Range** to **Automatic**, and tick **Show dashboard title** at the bottom of the left panel. On a small screen, scroll that panel down.
15. Drag the three sheets onto the page: map at top left, combination chart below it, detail on the right. Drop the detail at the far right edge, when the grey area covers the full height. If its labels are cut off or overlap the bars, click the small arrow beside **Layout** to hide the left panel. Then click an empty spot in the detail chart and drag its left edge a little to the left.
16. Choose **Dashboard > Actions…**, then **Add Action > Filter…**
    - Name: `Select to Filter`
    - Source sheet: only **Region and State Analysis**
    - Run action on: **Select**
    - Target sheets: untick **Region and State Analysis**
    - Clearing the selection will: **Show all values**

    Click **OK** in both windows.
17. In the detail chart, click the name of a region, or a state that makes a profit, such as **Indiana**. The other two charts change. Click it again to clear.
18. Name it `Sales and Profit Analysis` and **save as `workshop-17.twbx`**. Workshop 18 uses it.

![Dashboard with a map, a combination chart and a detailed bar chart](../images/17.png)

The picture uses a fixed size, shows both measures in one colour, and leaves out the dashboard title. In your chart, sales and profit have different colours.

![The same dashboard after clicking East, with the map and combination chart showing only that region](../images/17-clicked.png)

After clicking **East**, the other two charts show only that region.

## Questions

1. What is the total profit of the Central region?
2. In the South region, which sub-category has the lowest sales?

**Hint for question 1:** on `Region and State Analysis`, choose **Analysis > Totals > Add All Subtotals**.

**Hint for question 2:** on the dashboard, click the word **South** in the detail chart.

## Good to know

- Synchronize the axes whenever both use the same unit. Otherwise a small profit can look as tall as large sales.
- On the map, states that lost money get the *smallest* circles, so big losses are easy to miss. If you click a state with a loss, such as Texas, the map looks almost empty. Try swapping Color and Size.
- **Automatic** size fills any screen. For a published dashboard, a fixed size keeps your layout intact.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/17) · [All workshops](../README.md#workshops) · Next: [Sharing your work](18-sharing.md)
