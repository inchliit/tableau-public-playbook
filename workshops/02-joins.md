# Workshop 2: Joins

**Goal:** combine three sheets of one Excel file to see profit, manager and returns for each state.

**Use:** the Superstore Excel file (a new workbook, not the starter)

## The situation

An operations lead wants to know which states lose money, who manages them, and whether returns are part of the story. Those facts sit in three sheets: Orders, People and Returns.

## Build it

**Join the sheets**

1. Open a new workbook and connect to the Superstore Excel file.
2. Drag **Orders** to the canvas.
3. **Double-click the Orders box.** This opens the area where joins are made.
4. Drag **People** into this area, to the right of Orders. Click the circles between them and choose **Inner**, matched on **Region**.
5. Drag **Returns** in, also to the right of Orders. Choose **Left**, matched on **Order ID**.

Inner keeps only rows found in both sheets. Left keeps every order, even the ones with no return.

**Build the view**

6. Go to Sheet 1. Drag **State** to **Rows**, then **Person** to its right.
7. Drag **Profit** to **Columns**.
8. Click the sort-descending button on the toolbar.
9. Drag **Order ID (Returns)** to **Columns**. If Tableau asks, or shows it as a blue pill, right-click the pill and choose **Measure > Count (Distinct)**.
10. Click **Label** on the Marks card and tick **Show mark labels**.
11. Name the sheet `Profit by State`. Save as `.twbx`.

![Profit and number of returned orders for each state](../images/02.png)

## Questions

1. Which state is the least profitable?
2. Customers in which state returned the most orders?

## Good to know

- **If you skip step 3**, Tableau makes a *relationship*, which is a looser link. It's fine for many jobs, but it isn't a join.
- **Don't drop People underneath Orders.** That stacks the rows of one sheet under the other, which is called a union.
- **Check for doubled rows.** A join can repeat orders and inflate totals. This one doesn't: the edition we tested has 9,994 rows before and after.

## Tableau Public note: extracts

Many courses add a step here: create an extract with an incremental refresh. **You can't do that in Tableau Public.** There's no Extract Data command and no Live/Extract switch, because the app always makes its own extract when you save or publish.

It's still worth knowing the idea. An *extract* is a fast copy of your data. A *full refresh* copies everything again. An *incremental refresh* adds only rows newer than the last one, usually by date, so it misses edits to old rows. To practise it you need paid Tableau.

[Answers](../ANSWER-KEY.md) · [All workshops](../README.md#workshops) · Next: [Blending](03-blending.md)
