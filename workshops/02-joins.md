# Workshop 2: Joins

**Goal:** combine three sheets of one Excel file to see profit, manager and returns for each state or province.

**Use:** the Superstore Excel file (a new workbook, not the starter)

## The situation

An operations lead wants to know which places lose money, who manages them, and whether returns are part of the story. Those facts sit in three sheets: Orders, People and Returns.

## Build it

**Join the sheets**

1. Choose **File > New**. In the new window, click **Connect to Data**, choose **Microsoft Excel** and open the Superstore file.
2. Drag **Orders** to the canvas.
3. **Double-click the Orders box.** This opens the area where joins are made.
4. Drag **People** into this area, to the right of Orders. Click the circles between them and choose **Inner**, matched on **Region**.
5. Drag **Returns** in, also to the right of Orders. Click the new circles and choose **Left**, matched on **Order ID**. Below the canvas it should now say 10194 rows (9994 for the older file).

Inner keeps only rows found in both sheets. Left keeps every order, even the ones with no return.

**Build the view**

6. Go to Sheet 1. Drag **State/Province** to **Rows**, then **Regional Manager** to its right.
7. Drag **Profit** to **Columns**.
8. Click the sort-descending button on the toolbar.
9. Hold down the **right** mouse button and drag **Order ID (Returns)** to **Columns**, to the right of Profit. In the **Drop Field** window, choose **CNTD(Order ID (Returns))** and click **OK**. CNTD means count distinct: each order is counted once.
10. On the Marks card, click **All** at the top. Then click **Label** and tick **Show mark labels**.
11. Name the sheet `Profit by State`. Save as `.twbx`.

![Profit and number of returned orders for each state](../images/02.png)

## Questions

1. Which state or province is the least profitable?
2. Customers in which state or province returned the most orders?

## Good to know

- **If you drag Order ID (Returns) with the left button**, you get a blue pill in front of Profit. Right-click it, choose **Measure > Count (Distinct)**, then drag it to the right of Profit.
- **If you skip step 3**, Tableau makes a *relationship*, which is a looser link. It's fine for many jobs, but it isn't a join.
- **Don't drop People underneath Orders.** That stacks the rows of one sheet under the other, which is called a union.
- **Check for doubled rows.** A join can repeat orders and inflate totals. This one doesn't: the current file has 10,194 rows before and after.

## Tableau Public note: extracts

Many courses add a step here: create an extract with an incremental refresh. **You can't do that in Tableau Public.** There's no Extract Data command and no Live/Extract switch, because the app always makes its own extract when you save or publish.

It's still worth knowing the idea. An *extract* is a fast copy of your data. A *full refresh* copies everything again. An *incremental refresh* adds only rows newer than the last one, usually by date, so it misses edits to old rows. To practise it you need paid Tableau.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/2) · [All workshops](../README.md#workshops) · Next: [Blending](03-blending.md)
