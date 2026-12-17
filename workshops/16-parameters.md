# Workshop 16: Parameters

**Goal:** build one chart that can show nine different views, chosen by the reader.

**Use:** `superstore-starter.twbx`

## The situation

Three managers keep asking for the same chart with a small change: by product, by region, by customer; sales, profit, ratio. One chart with two menus can serve them all.

## Build it

**First menu**

1. At the top of the Data pane, open the small arrow menu and choose **Create Parameter…**
2. Name it `Select a Dimension`. Set the data type to **Integer** and allowable values to **List**. Click **Click to add**, type `1` and press **Enter**, then enter `2` and `3` the same way. **Display As** first repeats the numbers: double-click each one, delete the number and type the name. You should get:

   | Value | Display As |
   |---|---|
   | 1 | Sub-Category |
   | 2 | Region |
   | 3 | Customer Name |

3. Create a calculated field named `Dimension`:

   ```
   CASE [Select a Dimension]
   WHEN 1 THEN [Sub-Category]
   WHEN 2 THEN [Region]
   ELSE [Customer Name]
   END
   ```

**Second menu**

4. Create another Integer list parameter named `Select a Measure`:

   | Value | Display As |
   |---|---|
   | 1 | Sales |
   | 2 | Profit |
   | 3 | Profit Ratio |

5. Create a calculated field named `Measure`:

   ```
   CASE [Select a Measure]
   WHEN 1 THEN SUM([Sales])
   WHEN 2 THEN SUM([Profit])
   ELSE [Profit Ratio]
   END
   ```

**Build the view**

6. Drag **Dimension** to **Rows** and **Measure** to **Columns**.
7. Drag **Measure** to **Color** and turn on mark labels.
8. Right-click each parameter in the Data pane and choose **Show Parameter**.
9. Try the menus, then sort the bars.
10. Name the sheet `Dynamic Dimensions and Measures` and save.

![Bars of profit by sub-category, sorted from lowest](../images/16.png)

The picture shows Sub-Category and Profit.

## Questions

1. Which sub-category has the lowest profit?
2. Which customer has the highest sales?

## Good to know

- A parameter does nothing until a calculation, filter or reference line uses it.
- `Measure` can't have one number format that suits both dollars and percentages. Show the current choice in the title instead: double-click the title, click after `<Sheet Name>`, type a colon and a space, then click **Insert** and pick **Parameters.Select a Measure**. The title then changes with the menu.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/16) · [All workshops](../README.md#workshops) · Next: [Dashboard](17-dashboard.md)
