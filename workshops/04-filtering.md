# Workshop 4: Filtering

**Goal:** list only the customers who sent back at least half of their orders.

**Use:** the Superstore Excel file (a new workbook)

## The situation

A support team wants to call customers who return a lot. They need a short list, not a chart of everyone.

## Build it

1. Choose **File > New**, click **Connect to Data**, open the Superstore Excel file and drag **Orders** to the canvas.
2. Double-click the **Orders** box and drag **Returns** in beside it. Click the circles between them and choose **Left**, matched on **Order ID**. ([Workshop 2](02-joins.md) explains this.)
3. Go to Sheet 1 and drag **Customer Name** to **Rows**. If a **Warning** window says the field has many members, click **Add all members**.
4. Drag **Customer Name** to **Filters**. Open the **Condition** tab, choose **By formula**, and enter:

   ```
   COUNTD([Order ID (Returns)]) >= COUNTD([Order ID]) / 2
   ```

5. Click **OK**.
6. Hold down the **right** mouse button and drag **Order ID** to **Columns**. In the **Drop Field** window, choose **CNTD(Order ID)** and click **OK**.
7. Click the sort-descending button.
8. Drag **Region** to **Color** and turn on mark labels.
9. Name the sheet `Filtering` and save as `.twbx`.

![Ten customers with their order counts split by region](../images/04.png)

## Questions

1. How many customers are on the list?
2. Which region has the most returned orders from these customers?

**Hint for question 2:** right-click the **Filtering** tab and choose **Duplicate**. The copy keeps the filter. Drag the pills off Rows and Columns, then put Region on Rows and the distinct count of Order ID (Returns) on Columns.

## Good to know

- `COUNTD` and `CNTD` count each order once, even when it has several lines.
- `>=` means *at least* half. Change it to `>` for *more than* half and the list gets much shorter. When someone gives you a rule in words, check which one they mean.
- A customer with one order who returned it is at 100%. Think about adding a minimum number of orders.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/4) · [All workshops](../README.md#workshops) · Next: [Groups and sets](05-groups-and-sets.md)
