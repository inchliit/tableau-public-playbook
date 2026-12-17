# Workshop 10: Histograms

**Goal:** show how many customers placed 1 order, 2 orders, 3 orders and so on, with the most profitable at the top of each column.

**Use:** `superstore-starter.twbx`

## The situation

A loyalty team wants to know how often a typical customer comes back, and whether frequent buyers are also the profitable ones.

## Build it

**Two calculated fields**

1. `Count Distinct Orders`

   ```
   { FIXED [Customer Name] : COUNTD([Order ID]) }
   ```

2. `Index`

   ```
   INDEX()
   ```

**Build the view**

3. Drag **Count Distinct Orders** to **Columns**. Right-click the pill and choose **Dimension**, then right-click again and choose **Discrete**.
4. Drag **Index** to **Rows**.
5. Drag **Customer Name** to **Detail**. Choose **Add all members** if asked.
6. Right-click the **Index** pill and choose **Edit Table Calculation…**
   - Choose **Specific Dimensions** and tick **only Customer Name**.
   - Under **Sort order**, choose **Custom**, then **Profit**, **Sum**, **Ascending**.
   - Close the window.
7. Set the mark type to **Gantt Bar**. Until you do this, the columns look far too tall. That's normal.
8. Drag **Profit** to **Color**. Click **Color > Edit Colors…** and choose **Orange-Blue Diverging**.
9. Name the sheet `Profit ranked by Customer Orders` and save.

![Histogram of customers by number of orders, coloured by profit](../images/10.png)

Each thin line is one customer. The height of a column is the number of customers.

## Questions

1. How many customer names have exactly 4 orders?
2. Who is the most profitable customer, how much profit did they bring, and how many orders did they place?

**Hint for question 1:** hover over the top line of column 4 and read its Index.

## Good to know

- The columns count **customers**, not orders. 53 customers with 3 orders each is 159 orders.
- `FIXED` gives each customer one number that stays the same whatever else is in the chart.
- **A name isn't always one person.** In the current file, five customer IDs share the name Harry Olson, so this chart treats them as one customer. When you count real people, use an ID.
- `INDEX()` just numbers the rows 1, 2, 3. The sort in step 6 is what makes it a ranking.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/10) · [All workshops](../README.md#workshops) · Next: [Clustering](11-clustering.md)
