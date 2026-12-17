# What was tested

**Tested on:** Tableau Public 2024.2 (build 20242.24.0613.1930), Windows 11, December 2026.

**Superstore files:** the one Tableau offered for download on 17 December 2026 (10,194 order lines, 2023 to 2026, United States and Canada), and an older one (9,994 order lines, 2014 to 2017, United States only). The pictures show the current file.

## How

1. **Steps.** Every step was followed in the real app by an AI assistant that controlled the mouse and keyboard, starting from the files a learner has. Steps that failed or misled were rewritten. The menus and actions listed below couldn't be reached that way.
2. **Charts.** The pictures in this project are captures from the real app. Some of those workbooks were built by hand in the app, and others were written as files and then opened in it.
3. **Numbers.** Every answer was calculated separately in Python from the same file, for both editions. All 39 answers for the current file also matched what the walkthrough found.

## What was not tested

- **Right-click menus on pills and axes.** They didn't open under remote control. Each of those steps was done another way, or its menu name was found in the text stored inside the app. These have not been seen working from that menu: **Dual Axis** (Workshops 13 and 17), **Use Separate Legends** (14), **Describe Clusters** (11), **Compute Using** (8) and **Edit Table Calculation** (10).
- **Hovering and Ctrl-clicking in the Data pane.** Tooltips never appeared under remote control, so Workshop 6's tooltip has not been seen.
- **A person with a mouse.** Nobody has yet worked through all 18 workshops by hand. If a step is unclear, [please tell us](https://github.com/inchliit/tableau-public-playbook/issues).
- Tableau Public newer than 2024.2 (2026.3.2 was the newest on offer), and the Mac app.
- Publishing to a Tableau Public account. Those steps follow Tableau's documentation.
- The steps with the older Superstore file. Only its answers were calculated.

## Results by workshop

| # | Workshop | In Tableau Public | What changed from the classroom version |
|---|---|---|---|
| 1 | First view | Works | Starts from the Excel file, because there's no saved data source |
| 2 | Joins | Join works. **Incremental extract isn't possible** | Join steps rewritten for the current canvas. The count is added with the right mouse button, because a normal drag puts it in the wrong place. The extract part is now an explanation |
| 3 | Blending | Works | **Corrected.** The original matched a category number to a row counter, so most prices landed on the wrong category. New data files, an average instead of a sum |
| 4 | Filtering | Works | States that the rule is "at least half", not "more than half". Explains the warning about many items |
| 5 | Groups and sets | Works once Profit Ratio is created | Adds the missing step to save the file |
| 6 | Titles and tooltips | Works. The tooltip itself couldn't be seen | Opens the right file. The original pointed to one without the chart |
| 7 | Calculated fields | Works | **Corrected.** The set is built on State and counts customers once each. The goal is 20%, to match the brief; the original formula used 30% |
| 8 | Table calculations | Works | **Corrected.** Both original formulas gave the same result. They now use different Compute Using settings |
| 9 | Scatter and motion | Works, including the player | Asks for top sales and top profit separately, because they can be different products |
| 10 | Histograms | Works | Says the columns count customers, not orders. In the current file, five customer IDs share one name |
| 11 | Clustering | Works | New World Bank file, because the built-in one isn't included. The calculation handles missing years |
| 12 | Trends and forecasts | Works | Trend questions are answered before the forecast is turned on, and the average line is added after it, because switching the forecast hides the line |
| 13 | Pies on a map | Works. Dual Axis was set in the file, not by menu | Adds Country/Region first: without it, the map stays empty. Needs Profit Ratio |
| 14 | Measure Names | Table works. Separate legends found in the app's text only | "Number of Records" no longer exists |
| 15 | Custom dates | Works, including the sort | Adds the sorting step, which was mentioned but never explained |
| 16 | Parameters | Works | Explains how to fill in the list of names |
| 17 | Dashboard | Works. Clicking a region filtered the other two charts | Adds Country/Region to the map, for the same reason as in Workshop 13 |
| 18 | Sharing | **Most of the original isn't possible.** CSV export and the packaged workbook work | Rewritten around what the free app can do |

## Facts about Tableau Public 2024.2

Seen directly in the app:

- The start page connects to Excel, text, JSON, Microsoft Access, PDF, spatial and statistical files. There is no Saved Data Sources list.
- There's no Extract Data command and no Live/Extract switch.
- **Worksheet > Copy** and **Worksheet > Export** are greyed out. The File menu has no Print to PDF and no PowerPoint export.
- **Ctrl+S** belongs to **Save to Tableau Public**. **File > Save** has no shortcut.
- Adding a field with more than 1,000 different values to Rows or Columns opens a warning.
- A `.twb` saved locally pointed to data in Windows' temporary folder. A `.twbx` had the data inside it.
- An old-format `.xls` file renamed to `.xlsx` is refused with "Unable to connect to the Excel file. It might be corrupt." With its proper name, it opens.

## Sources

- [Tableau edition comparison](https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm)
- [Saving to Tableau Public](https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_tableaupublic.htm)
- [Tableau Public FAQ](https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm)
- [Refreshing extracts](https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm)
- [Exporting data](https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm)
- [Saving files locally](https://www.tableau.com/blog/local-file-save-tableau-desktop-public-edition)
