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
4. Choose **Analysis > Trend Lines > Edit All Trend Lines…** and pick **Exponential**. Click **OK**, hover over the line, and note the R-Squared.
5. Edit again. Pick **Polynomial** and set **Degree** to 3. Note the P-value.
6. Edit again. Go back to **Linear** and untick **Show confidence bands**.

**Forecast**

7. Choose **Analysis > Forecast > Show Forecast**.
8. If you now see two trend lines, edit the trend lines again and untick **Allow a trend line per color**.

**Average line and labels**

9. Right-click the **Sales** axis and choose **Add Reference Line**. Set the scope to **Entire Table** and the value to **SUM(Sales)**, **Average**.
10. Set **Label** to **Custom** and enter `<Computation> is $<Value>`. The arrow beside the box inserts the two codes.
11. Click **Label** on the Marks card, tick **Show mark labels**, and choose **Min/Max**.
12. Name the sheet `Monthly Sales` and save.

![Monthly sales with a trend line and a one-year forecast](../images/12.png)

The picture shows the chart after step 8.

## Questions

1. What is the R-Squared of the exponential trend?
2. What is the P-value of the polynomial trend with degree 3?
3. Which of these two models fits better, and is it a good fit?

## Good to know

- **R-Squared** says how much of the up and down the line explains, from 0 to 1. A **P-value** below 0.05 suggests the trend isn't just chance. A trend can be real and still be a poor guide to any one month.
- Adding bends to a polynomial never lowers its R-Squared. That doesn't make it better at predicting.
- The average line includes the forecast months while the forecast is showing. Turn the forecast off to see the average of real sales.
- Tableau may leave out the last month as possibly incomplete, so the forecast can start one month early.

[Answers](../ANSWER-KEY.md) · [All workshops](../README.md#workshops) · Next: [Pie charts on a map](13-pies-on-a-map.md)
