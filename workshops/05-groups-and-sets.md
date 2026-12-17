# Workshop 5: Groups and sets

**Goal:** treat three small product lines as one, then highlight the best and worst sellers.

**Use:** `superstore-starter.twbx`

## The situation

A merchandiser is planning a clearance sale. Envelopes, labels and paper share one shelf, so they should count as one line. They also want the top two and bottom two lines to stand out.

## Build it

**Group the paper products**

1. Drag **Sub-Category** to **Rows** and **Sales** to **Columns**.
2. In the chart, hold **Ctrl** (Mac: **Command**) and click the names Envelopes, Labels and Paper.
3. Click the paper-clip button on the toolbar. If a small menu opens, choose **Sub-Category**. The three names become one row.
4. Right-click the new row's name, choose **Edit Alias…**, and type `Paper Products`.

**Make the sets**

5. In the Data pane, right-click **Sub-Category (group)** and choose **Create > Set…**
6. Name it `Top 2`. On the **Top** tab choose **By field**, then **Top 2** by **Sales**, **Sum**. Click **OK**.
7. Do the same for a set named `Bottom 2`, choosing **Bottom** instead.
8. Hold **Ctrl** and click both sets. Right-click and choose **Create Combined Set…** Check that the window lists both `Top 2` and `Bottom 2`.
9. Name it `Top and Bottom`, keep **All members in both sets**, and click **OK**.

**Finish the view**

10. Drag **Top and Bottom** to **Color**.
11. Drag **Profit Ratio** to **Label**.
12. Name the sheet `Sales by Sub-Category`.
13. **Save as `workshop-05.twbx`.** Workshop 6 starts from this file.

![Sales by product line with the top and bottom two highlighted](../images/05.png)

## Questions

1. Which two product lines have the lowest sales?
2. What is the profit ratio for Supplies, and what does its sign tell you?

## Good to know

A **group** is a fixed list that you choose. It doesn't update by itself, but you can change it: right-click it and choose **Edit Group…** A **set** sorts items into "in" or "out", and can update itself when the data changes.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/5) · [All workshops](../README.md#workshops) · Next: [Titles, captions and tooltips](06-titles-captions-tooltips.md)
