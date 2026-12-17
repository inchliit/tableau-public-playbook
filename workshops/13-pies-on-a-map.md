# Workshop 13: Pie charts on a map

**Goal:** put a small pie chart on every state to show who buys there.

**Use:** `superstore-starter.twbx`

## The situation

A regional manager wants one map that answers two things: how big is each state, and which kind of customer makes up its sales?

## Build it

1. Double-click **State**. Set the mark type to **Map**.
2. Drag **Region** to **Color**.
3. Hold **Ctrl** (Mac: **Command**) and drag the **Latitude (generated)** pill on Rows to the right, so there are two. You get two maps.
4. On the Marks card, open the **second** Latitude section. Set its mark type to **Pie** and remove **Region** from it.
5. Drag **Segment** to **Color** and **Sales** to **Size** in that same section.
6. Right-click the **Sales** pill and choose **Quick Table Calculation > Percent of Total**.
7. Right-click the second Latitude pill on Rows and choose **Dual Axis**. The pies now sit on the map.
8. Click **Size** and make the pies larger.
9. Name the sheet `State-wise Segment Analysis` and save.

![US map coloured by region with a pie chart on each state](../images/13.png)

The pies in the picture are at the default size, before step 8.

## Questions

1. Which state has the biggest share of all sales?
2. What is the profit ratio for the Corporate segment in New York?

**Hint for question 1:** on a new sheet, put State on Rows and Sales on Columns, then use Percent of Total and sort.

**Hint for question 2:** drag Profit Ratio to **Tooltip** in the pie section, then hover over New York.

## Good to know

- People read pies on maps slowly, and small states are hard to compare. Use them for a first look, and a bar chart when the numbers matter.
- If your copy of Superstore includes Canada, filter Country to the United States to match the picture.

[Answers](../ANSWER-KEY.md) · [All workshops](../README.md#workshops) · Next: [Measure Names and Values](14-measure-names-and-values.md)
