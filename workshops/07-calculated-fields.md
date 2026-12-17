# Workshop 7: Calculated fields

**Goal:** set a different sales goal for strong states and for new ones, and show it next to actual sales.

**Use:** `superstore-starter.twbx`

## The situation

A sales director splits states in two:

- **Developing:** at least 100 customers. The goal is 20% more sales.
- **Emerging:** fewer than 100 customers. The goal is what sales would be *if* the state had 100 customers who each spent today's average.

## Build it

**Mark the strong states**

1. Right-click **State/Province** and choose **Create > Set…** Name it `States with 100+ Customers`.
2. On the **Condition** tab choose **By formula** and enter:

   ```
   COUNTD([Customer Name]) >= 100
   ```

**Add three calculated fields** (**Analysis > Create Calculated Field…**)

3. `Average sales per customer`

   ```
   AVG({ INCLUDE [Customer Name] : SUM([Sales]) })
   ```

4. `Sales Goal`

   ```
   IF MIN([States with 100+ Customers]) = TRUE
   THEN SUM([Sales]) * 1.2
   ELSE 100 * [Average sales per customer]
   END
   ```

5. `Emerging or Developing State`

   ```
   IF COUNTD([Customer Name]) >= 100
   THEN "Developing State"
   ELSE "Emerging State"
   END
   ```

**Build the view**

6. Drag **State/Province** to **Rows** and **Sales** to **Columns**. Sort descending.
7. Drag **Customer Name** to **Rows**, to the right of State/Province. If a **Warning** window says the field has many members, click **Add all members**. You get a very long list for a moment. Right-click the **Customer Name** pill, choose **Measure > Count (Distinct)**, then right-click it again and choose **Discrete**.
8. Set the mark type to **Bar**. Drag **Emerging or Developing State** to **Color**.
9. Drag **Sales Goal** to **Detail**.
10. Right-click the **Sales** axis and choose **Add Reference Line**. Set the scope to **Per Cell**, the value to **Sales Goal**, and the label to **None**.
11. Name the sheet `Developing and Emerging States` and save.

![Bars of actual sales with a line for each state's goal](../images/07.png)

**Shortcut:** with State/Province, Sales and Sales Goal in the view, **Show Me > bullet graph** builds something similar. If the bar and the line are the wrong way round, right-click the axis and choose **Swap Reference Line Fields**.

## Questions

1. Which states or provinces have the fewest customers, and how many do they have?
2. How many states or provinces have at least 100 customers?
3. What is the goal for Texas?

## Good to know

- **Build the set on State/Province, not on Customer Name.** A set on Customer Name looks at one customer at a time, so the count is always 1 and the set is empty. Small states still look right, but every state with 100 or more customers gets the wrong goal. If a goal is *lower* than current sales for a big state, this is usually why.
- **Use `COUNTD`, not `COUNT`.** `COUNT` counts order lines, so a busy customer is counted many times.
- `INCLUDE` works out sales per customer first, then averages them for each state.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/7) · [All workshops](../README.md#workshops) · Next: [Table calculations](08-table-calculations.md)
