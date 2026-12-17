# Workshop 9: Scatter plots and motion

**Goal:** see every product's sales and profit at once, then play it through time.

**Use:** `superstore-starter.twbx`

## The situation

A product manager suspects a few products bring in a lot of sales but lose money. They want to spot them, and to see if it happens every year.

## Build it

1. Drag **Sales** to **Columns** and **Profit** to **Rows**. You get a single dot.
2. Drag **Product Name** to **Detail**. If Tableau warns about the number of items, choose **Add all members**. Now there's one dot for each product.
3. Drag **Category** to **Color**.
4. Drag **Region** to **Rows**, to the left of Profit.
5. Drag **Order Date** to **Pages**. A small player appears.
6. Press play to step through the years.
7. Name the sheet `Product Analysis` and save.

![Scatter plot of sales and profit by region for one year](../images/09.png)

**For a smoother animation:** right-click the pill on Pages and choose the **Month** option that includes the year, such as "May 2015".

## Questions

1. In the West region, which states or provinces have sold only one product?
2. In the East region, in the last year of your data, which product had the highest sales? Which had the highest profit?

**Hint for question 1:** make a new sheet. Drag Region to **Filters** and tick only West. Put State/Province on Rows. Hold down the **right** mouse button, drag Product Name to Columns and choose **CNTD(Product Name)**, the distinct count. Then click **Label** and tick **Show mark labels**: a bar of 1 is too short to see.

## Good to know

- Dots below the zero line lost money. A dot far to the right *and* below zero sells well at a loss.
- The top product by sales isn't always the top product by profit. Answer the two separately.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/9) · [All workshops](../README.md#workshops) · Next: [Histograms](10-histograms.md)
