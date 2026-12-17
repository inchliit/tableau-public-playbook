# Workshop 1: Your first view

**Goal:** compare three customer segments across product categories and years in one chart.

**Use:** `superstore-starter.twbx`

## The situation

A shop sells furniture, office supplies and technology to home buyers, companies and home offices. The owner wants one page that shows who buys what, and how it changed each year.

## Build it

1. Drag **Category** to **Rows**.
2. Drag **Order Date** to **Columns**. Tableau shows it as a year.
3. Drag **Segment** to **Columns**, to the right of the year.
4. Drag **Sales** to **Rows**, to the right of Category.
5. On the Marks card, open the mark type list and choose **Line**.
6. Drag **Order Date** to **Color**.
7. Double-click the sheet's tab at the bottom and name it `Annual Sales`. Save as `.twbx`.

![Lines of sales by segment for each category and year](../images/01.png)

## Questions

1. Which segment has the highest sales over all the years?
2. In which year and category did Home Office sell more than Corporate?

**Hint for question 1:** make a new sheet with only Segment and Sales.

## Good to know

A line suggests movement from one point to the next, but segments have no natural order. Switch the mark type to **Bar** and decide which version is easier to read.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/1) · [All workshops](../README.md#workshops) · Next: [Joins](02-joins.md)
