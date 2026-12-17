# Setup

You do this once. It gives you a starter workbook that most of the workshops use.

## 1. Install Tableau Public

Download it from [public.tableau.com](https://public.tableau.com) and install it. You need an account only if you want to publish.

Use version 2024.2 or later. Tableau describes saving to your own computer [here](https://www.tableau.com/blog/local-file-save-tableau-desktop-public-edition).

## 2. Get the Superstore file

Tableau Public doesn't include the sample data that paid Tableau has, so there's no "Saved Data Sources" list on the start page.

1. Go to Tableau's [sample data page](https://public.tableau.com/app/learn/sample-data) and download the **Superstore** file.
2. Put it in a folder you'll keep, next to the files from this project's `data` folder.

To get the `data` folder, click **Code > Download ZIP** at the top of this project's page.

> **"Unable to connect to the Excel file. It might be corrupt."** The file may have the wrong ending. An old-style Excel file named `.xlsx` won't open in Tableau. Rename it to end in `.xls` and try again.

## 3. Make the starter workbook

1. Open Tableau Public. Under **Connect**, click **Microsoft Excel** and choose the Superstore file.
2. Drag **Orders** from the left onto the empty canvas.
3. Click **Sheet 1** at the bottom.
4. Choose **Analysis > Create Calculated Field…**. Name it `Profit Ratio`, type this formula, and click **OK**:

   ```
   SUM([Profit]) / SUM([Sales])
   ```

5. In the Data pane, right-click **Profit Ratio** and choose **Default Properties > Number Format… > Percentage**, with one decimal.

Paid Tableau's built-in Superstore already has Profit Ratio. The Excel file doesn't, and seven of the workshops need it.

## 4. Save it the safe way

1. Choose **File > Save As…**
2. Change **Save as type** from `.twb` to **Tableau Packaged Workbook (.twbx)**.
3. Name it `superstore-starter.twbx`.

Why this matters: in our test, a `.twb` saved from Tableau Public kept its data in Windows' temporary folder. When that folder is cleaned, the workbook no longer opens. A `.twbx` carries its data inside the file.

For each workshop, open `superstore-starter.twbx` and use **File > Save As…** to give the workshop its own file.

## Finding your way around

If a class or video shows something different, it's often one of these:

| Older lessons say | In the version tested |
|---|---|
| Dimensions and Measures headings | One list with a thin line: dimensions above, measures below |
| Show Quick Filter | Show Filter |
| Show Parameter Control | Show Parameter |
| Edit Relationships (for a blend) | Data > Edit Blend Relationships… |
| Filled Map | Map, in the mark type list |
| Number of Records | A count named after the table, such as Orders (Count) |
| Dropping two tables makes a join | It makes a relationship. Double-click the table first to make a join ([Workshop 2](workshops/02-joins.md)) |

A **pill** is the coloured capsule you get when you drop a field on a shelf. Blue pills make labels; green pills make an axis.

Newer copies of Superstore may name some columns differently, such as State/Province for State. Use whichever name you see.

Next: [Workshop 1](workshops/01-first-view.md)
