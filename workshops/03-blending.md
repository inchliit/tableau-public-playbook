# Workshop 3: Blending

**Goal:** link two separate files on a field that has a different name in each.

**Use:** `data/product_catalog.csv` and `data/vendor_prices.csv` (a new workbook)

## The situation

A buyer keeps the product categories in one file and the price quotes from four vendors in another. They want the average quoted price for each category.

## Build it

**Connect both files**

1. Open a new workbook. Under **Connect**, click **Text file** and choose `product_catalog.csv`.
2. Go to Sheet 1. Choose **Data > New Data Source**, click **Text file**, and choose `vendor_prices.csv`.
3. Go back to Sheet 1. The Data pane now lists both sources at the top.

**Tell Tableau what matches**

4. Choose **Data > Edit Blend Relationships…**
5. Set the primary source to `product_catalog`. Choose **Custom**, then **Add…**
6. Match **Category Name** with **Product Group**. Click **OK** twice.

**Build the view**

7. Click `product_catalog` in the Data pane. Drag **Category Name** to **Rows**. This makes it the primary source.
8. Click `vendor_prices`. Check that the link icon beside **Product Group** is on.
9. Drag **Vendor Item Price** to **Columns**. Right-click the pill and choose **Measure > Average**.
10. Drag **Dept ID** to **Color**. If you get a colour gradient, right-click the pill and choose **Discrete**.
11. Turn on mark labels and name the sheet `Item Price by Category`.

![Average vendor price for each category, coloured by department](../images/03.png)

## Questions

1. Which categories have an average vendor price above $500?
2. Which is cheaper on average, Laptops or Tablets?

## Good to know

- **Why average?** Each item has four quotes. A sum would add all four together and make Laptops look like a $21,674 purchase.
- **Always check what you matched.** Two fields can link without an error and still mean different things. If an ID number in one table is just a row counter, matching on it gives a neat chart with the wrong prices. Pick one category and check it against the file by hand.
- **Blend or join?** A join combines rows first, then adds up. A blend adds up each source first, then lines up the results.

[Answers](../ANSWER-KEY.md) · [All workshops](../README.md#workshops) · Next: [Filtering](04-filtering.md)
