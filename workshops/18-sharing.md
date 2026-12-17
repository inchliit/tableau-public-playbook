# Workshop 18: Sharing your work

**Goal:** get your work to people who don't use Tableau.

**Use:** `workshop-17.twbx`, the file you saved in [Workshop 17](17-dashboard.md)

## The situation

A community group wants your dashboard, the numbers behind one chart, and a picture for their slides. They don't have Tableau.

## What works in Tableau Public

Export is where the free app differs most from paid Tableau. If your course tells you to use one of the paid menus, use the last column instead.

| You want | Paid Tableau | Tableau Public 2024.2 | Do this instead |
|---|---|---|---|
| A picture | Worksheet > Export > Image | Greyed out | Take a screenshot |
| A table for Excel | Worksheet > Copy > Crosstab | Greyed out | Export the source to CSV and add up the totals in Excel |
| An Access file | Worksheet > Export > Data | Greyed out | Export the source to CSV |
| A PDF | File > Print to PDF | Not in the menu | Print your screenshots to PDF |
| PowerPoint | File > Export as PowerPoint | Not in the menu | Paste your screenshots into slides |
| A file others can open in Tableau | Export Packaged Workbook | **Works** | |
| A web link | Save to Tableau Public | **Works**, public to everyone | |

## Build it

**1. A picture**

1. Open the dashboard and click the presentation button on the toolbar to hide the menus. Press **Esc** to leave.
2. Take a screenshot: **Windows + Shift + S** on Windows, **Command + Shift + 4** on a Mac.

**2. The numbers**

3. Go to `Region and State Analysis` and choose **Worksheet > Duplicate as Crosstab**. Click the new tab, `Region and State Analysis (2)`, to see the same data as a table. It stays inside Tableau, so take a screenshot to share it.
4. For the full data, go to the **Data Source** page and choose **Data > Export Data to CSV > Orders…** Save the file, then open it in Excel. It holds every order line, not only the chart's totals.

**3. The workbook**

5. Click any sheet tab to leave the **Data Source** page. Then choose **File > Export Packaged Workbook…** The `.twbx` holds the charts and the data. Anyone with Tableau Public can open it.

**4. A web link (optional)**

6. Read the box below first.
7. Choose **File > Save to Tableau Public…** and sign in.
8. Name the workbook and click **Save**. Your viz opens in the browser, with a link you can share.

> **Publishing makes everything public.** Tableau says that published workbooks and data are [not private and can be opened by anyone](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_tableaupublic.htm).
>
> - By default, viewers can download the viz **and its underlying data**. To stop this, turn off **Let others download or make a copy of this viz** in the viz's settings.
> - Hiding a viz removes it from your profile, but anyone with the link can still see it.
> - Hiding a column on your chart doesn't remove it from the data. Delete private columns *before* you connect.
>
> Tableau also says that the Public edition is [not for commercial use](https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm). For paid work or private data, look at Tableau Desktop Free Edition or a paid licence.
>
> Tableau's [FAQ](https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm) covers these settings.

## Questions

1. The group has no Tableau, and they may see the chart but not the full data. Which of the four options can you use safely?
2. Your Excel file changes next week. Does your published viz change too?

**Hint for question 2:** Tableau Public keeps a copy of your data from the moment you publish.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/18) · [All workshops](../README.md#workshops)

You've finished. The best next step is to repeat Workshop 17 with data you care about.
