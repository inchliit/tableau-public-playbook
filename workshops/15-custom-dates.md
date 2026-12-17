# Workshop 15: Custom dates

**Goal:** make a month-by-month table, then sort it by a number that isn't shown in it.

**Use:** `superstore-starter.twbx`

## The situation

A sales lead sends a monthly report. This time the question is different: which months were the most *profitable*, not just the busiest?

## Build it

1. In the Data pane, right-click **Order Date** and choose **Create > Custom date…**
2. Set **Detail** to **Month / Year**, keep **Date Part**, and click **OK**. A new field, **Order Date (Month / Year)**, appears.
3. Drag the new field to **Rows** and **Category** to **Columns**.
4. Drag **Sales** to **Text**, then again to **Color**.
5. Set the mark type to **Square**.
6. Drag **Profit Ratio** to **Tooltip**.
7. Name the sheet `Sales by Month and Category`.

![Coloured table of monthly sales for three categories](../images/15.png)

8. Right-click the date pill on Rows and choose **Sort…** Set **Sort By** to **Field**, **Descending**, with **Profit Ratio**. The most profitable month moves to the top.
9. Save.

The picture shows the table before step 8.

## Questions

1. In August of the first year, which category sold the most?
2. In the second year, which month had the best profit ratio across all categories?

**Hint for question 2:** drag Order Date to **Filters** and keep only the second year.

## Good to know

A dark row is a busy month. A row near the top after sorting is a profitable one. They're often different months.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/15) · [All workshops](../README.md#workshops) · Next: [Parameters](16-parameters.md)
