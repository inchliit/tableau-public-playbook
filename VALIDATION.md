# What was tested

**Tested on:** Tableau Public 2024.2 (build 20242.24.0613.1930), Windows 11, December 2026, with the Superstore edition covering 2014 to 2017.

## How

1. **Charts.** Each finished chart was built as a workbook file, opened in the real Tableau Public app, and captured. The pictures in this project are those captures.
2. **Numbers.** Every answer was calculated separately in Python from the same file. Where a Tableau chart showed the number, the two matched.
3. **Menus.** Main menus were opened in the app and read. Right-click menus couldn't be opened in this setup, so their wording comes from the text stored inside the app.

## What was not tested

- **No one has clicked through all 18 workshops by hand from start to finish.** The results were tested, not every drag and drop on the way there.
- Tableau Public newer than 2024.2 (2026.3.2 was the newest on offer), and the Mac app.
- Publishing to a Tableau Public account. Those steps follow Tableau's documentation.
- The current Superstore download. Its size differs from the one tested, so expect different numbers and perhaps some different column names.
- Show Me's bullet graph, and the CSV export in Workshop 18. The menu item is there, but no file was exported.

## Results by workshop

| # | Workshop | In Tableau Public | What changed from the classroom version |
|---|---|---|---|
| 1 | First view | Works | Starts from the Excel file, because there's no saved data source |
| 2 | Joins | Join works. **Incremental extract isn't possible** | Join steps rewritten for the current canvas. The extract part is now an explanation |
| 3 | Blending | Works | **Corrected.** The original matched a category number to a row counter, so most prices landed on the wrong category. New data files, an average instead of a sum |
| 4 | Filtering | Works | States that the rule is "at least half", not "more than half" |
| 5 | Groups and sets | Works once Profit Ratio is created | Adds the missing step to save the file. The group was tested with an equivalent calculated field |
| 6 | Titles and tooltips | Menus confirmed, no chart captured | Opens the right file. The original pointed to one without the chart |
| 7 | Calculated fields | Works | **Corrected.** The set is built on State and counts customers once each. The goal is 20%, to match the brief; the original formula used 30% |
| 8 | Table calculations | Works | **Corrected.** Both original formulas gave the same result. They now use different Compute Using settings |
| 9 | Scatter and motion | Works. Playing the animation wasn't tested | Asks for top sales and top profit separately, because they can be different products |
| 10 | Histograms | Works | Says the columns count customers, not orders |
| 11 | Clustering | Works | New World Bank file, because the built-in one isn't included. The calculation handles missing years |
| 12 | Trends and forecasts | Works | Trend questions are answered before the forecast is turned on. The average line and Min/Max labels weren't captured |
| 13 | Pies on a map | Works | Needs Profit Ratio |
| 14 | Measure Names | Table works. Separate legends confirmed by menu text only | "Number of Records" no longer exists |
| 15 | Custom dates | Works, including the sort | Adds the sorting step, which was mentioned but never explained |
| 16 | Parameters | Works in the three combinations tested | None |
| 17 | Dashboard | Opens with all three charts. Clicking the filter action wasn't tested | None |
| 18 | Sharing | **Most of the original isn't possible** | Rewritten around what the free app can do |

## Facts about Tableau Public 2024.2

Seen directly in the app:

- The start page connects to Excel, text, JSON, Microsoft Access, PDF, spatial and statistical files. There is no Saved Data Sources list.
- There's no Extract Data command and no Live/Extract switch.
- **Worksheet > Copy** and **Worksheet > Export** are greyed out. The File menu has no Print to PDF and no PowerPoint export.
- A `.twb` saved locally pointed to data in Windows' temporary folder. A `.twbx` had the data inside it.
- An old-format `.xls` file renamed to `.xlsx` is refused with "Unable to connect to the Excel file. It might be corrupt." With its proper name, it opens.

## Sources

- [Tableau edition comparison](https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm)
- [Saving to Tableau Public](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_tableaupublic.htm)
- [Tableau Public FAQ](https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm)
- [Refreshing extracts](https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm)
- [Exporting data](https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm)
- [Saving files locally](https://www.tableau.com/blog/local-file-save-tableau-desktop-public-edition)
