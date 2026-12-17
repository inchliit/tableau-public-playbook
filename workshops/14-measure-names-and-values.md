# Workshop 14: Measure Names and Values

**Goal:** show several measures in one coloured table, each with its own colour scale.

**Use:** `superstore-starter.twbx`

## The situation

A buyer wants sales, profit, profit ratio and quantity for every product line, by year, in one table they can scan quickly.

## Build it

1. Drag **Order Date** and then **Sub-Category** to **Rows**.
2. Drag **Measure Names** to **Columns**.
3. Drag **Measure Values** to **Text**, then drag it again to **Color**.
4. Set the mark type to **Square**.
5. Right-click **Measure Names** on Columns and choose **Show Filter**.
6. In the filter, tick only **Profit**, **Profit Ratio**, **Quantity** and **Sales**.
7. Right-click **Measure Values** on Color and choose **Use Separate Legends**.
8. Name the sheet `Subcategory Analysis` and save.

![Coloured table of profit, ratio, quantity and sales by product line](../images/14.png)

The picture shows the table before step 7, so all four columns share one colour scale. After step 7, each column has its own.

## Questions

1. What were total sales in the East region in the first year of your data?
2. What was the profit ratio for Binders in the Central region in the third year?

**Hint:** drag Region to **Filters**, below the Measure Names pill, and pick one region. If you drop it on top of that pill, it replaces it. For question 1, also choose **Analysis > Totals > Add All Subtotals**.

## Good to know

- **Measure Names** holds the names of your number fields. **Measure Values** holds the numbers. They always work as a pair.
- Without separate legends, all the numbers share one scale. Sales are so much larger than ratios that every ratio gets the same colour.
- Don't average ratios. Tableau's subtotal divides total profit by total sales, which is what you want.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/14) · [All workshops](../README.md#workshops) · Next: [Custom dates](15-custom-dates.md)
