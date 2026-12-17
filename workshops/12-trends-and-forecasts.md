# Workshop 12: Trends and forecasts

**Goal:** show monthly sales with a trend line, a forecast and an average line.

**Use:** `superstore-starter.twbx`

## The situation

A founder is preparing for a yearly meeting and expects three questions. Are we growing? What might next year look like? What's a normal month?

## Build it

**Monthly line**

1. Drag **Order Date** to **Columns** and **Sales** to **Rows**.
2. Right-click the Order Date pill and choose the **second Month** in the menu, the one with a year in its example. The pill turns green.

**Trend models** (do this before the forecast)

3. Choose **Analysis > Trend Lines > Show Trend Lines**.
4. Choose **Analysis > Trend Lines > Edit All Trend Lines…** and pick **Exponential**. Click **OK**, hover over the line, and write down the R-Squared and the P-value.
5. Edit again. Pick **Polynomial**, set **Degree** to 3 and click **OK**. Write down both numbers again.
6. Edit again. Go back to **Linear** and make sure **Show confidence bands** is not ticked.

**Forecast**

7. Choose **Analysis > Forecast > Show Forecast**.
8. If you now see two trend lines, edit the trend lines again and untick **Allow a trend line per color**.

**Average line and labels**

9. Right-click the **Sales** axis and choose **Add Reference Line**. Set the scope to **Entire Table** and the value to **SUM(Sales)**, **Average**.
10. Set **Label** to **Custom** and enter `<Computation> is $<Value>`. The arrow beside the box inserts the two codes.
11. Click **Label** on the Marks card, tick **Show mark labels**, and choose **Min/Max**.
12. Name the sheet `Monthly Sales` and save.

![Monthly sales with a trend line and a one-year forecast](../images/12.png)

This is the chart after step 8.

![The same chart without the forecast, with an average line and labels on the lowest and highest months](../images/12-average.png)

This one shows the average line and labels from steps 9 to 11. Here the forecast was turned off first, so the average counts real sales only. With the forecast on, yours is higher.

## Questions

1. What is the R-Squared of the exponential trend?
2. What is the P-value of the polynomial trend with degree 3?
3. Compare the two R-Squared values. Which model fits better, and is it a good fit?

## Good to know

- **R-Squared** says how much of the up and down the line explains, from 0 to 1. A **P-value** below 0.05 suggests the trend isn't just chance. A trend can be real and still be a poor guide to any one month.
- Adding bends to a polynomial never lowers its R-Squared. That doesn't make it better at predicting.
- **Keep this order.** When you turn the forecast on or off, the average line disappears. Switch the forecast back and the line returns. The labels stay.
- While the forecast is showing, the trend line and the average line both include the forecast months. To see them for real sales only, turn the forecast off and add the average line again (steps 9 and 10).
- Tableau may leave out the last month as possibly incomplete, so the forecast can start one month early.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/12) · [All workshops](../README.md#workshops) · Next: [Pie charts on a map](13-pies-on-a-map.md)
