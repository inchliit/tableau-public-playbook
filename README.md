# Tableau Public Playbook

Eighteen hands-on workshops that take you from your first chart to an interactive dashboard, using only the **free** Tableau Public app.

Most Tableau course material is written for the paid Desktop edition, so some steps fail in the free one: menus are missing, the built-in sample data isn't there, and saved work can stop opening. Every workshop here was checked in Tableau Public and rewritten where it didn't work.

![The dashboard you build in Workshop 17](images/17.png)

## Start here

1. Do the one-time [setup](SETUP.md): install the app, get the sample data, and save a starter workbook.
2. Work through the workshops in order. Each has a goal, steps, a picture of the result and questions.
3. Check yourself with the [answer key](ANSWER-KEY.md).

## Workshops

| # | Workshop | You practise |
|---|---|---|
| 1 | [Your first view](workshops/01-first-view.md) | Rows, Columns, mark types, colour |
| 2 | [Joins](workshops/02-joins.md) | Combining sheets, inner and left joins, extracts |
| 3 | [Blending](workshops/03-blending.md) | Linking two separate data sources |
| 4 | [Filtering](workshops/04-filtering.md) | Filters that use a formula |
| 5 | [Groups and sets](workshops/05-groups-and-sets.md) | Groups, aliases, top and bottom sets |
| 6 | [Titles, captions and tooltips](workshops/06-titles-captions-tooltips.md) | Making a chart ready to present |
| 7 | [Calculated fields](workshops/07-calculated-fields.md) | IF logic, level of detail, targets |
| 8 | [Table calculations](workshops/08-table-calculations.md) | Window averages and what they compute over |
| 9 | [Scatter plots and motion](workshops/09-scatter-and-motion.md) | Scatter plots, the Pages shelf |
| 10 | [Histograms](workshops/10-histograms.md) | FIXED calculations, INDEX, Gantt bars |
| 11 | [Clustering](workshops/11-clustering.md) | Maps, finding natural groups |
| 12 | [Trends and forecasts](workshops/12-trends-and-forecasts.md) | Trend models, forecasts, reference lines |
| 13 | [Pie charts on a map](workshops/13-pies-on-a-map.md) | Dual-axis maps |
| 14 | [Measure Names and Values](workshops/14-measure-names-and-values.md) | Highlight tables, separate colour legends |
| 15 | [Custom dates](workshops/15-custom-dates.md) | Month/year dates, sorting by another field |
| 16 | [Parameters](workshops/16-parameters.md) | Letting the reader choose what to see |
| 17 | [Dashboard](workshops/17-dashboard.md) | Layout, combination charts, filter actions |
| 18 | [Sharing your work](workshops/18-sharing.md) | What Tableau Public can and can't export |

## Three things to know first

- **Anything you publish to Tableau Public is visible to everyone on the internet.** Never publish customer names, email addresses or company data. You can do all 18 workshops without publishing.
- **Save as `.twbx`, not `.twb`.** Save As offers `.twb` first, and a `.twb` made in Tableau Public can stop opening later. [Setup](SETUP.md#4-save-it-the-safe-way) explains why.
- **Your numbers may differ from the pictures.** Tableau updates its sample file with new dates. [`tools/answer_key.py`](tools/answer_key.py) works out the answers for your copy.

## How it was checked

Tested in Tableau Public 2024.2 on Windows in December 2026. Newer versions and the Mac app were not tested, so a menu may sit somewhere slightly different. [VALIDATION.md](VALIDATION.md) lists what was tested for each workshop, what was not, and what had to change.

Found a step that doesn't work? Please open an issue with your Tableau version and the workshop number.

## Licence and credits

- Text, pictures and made-up data: [CC BY 4.0](LICENSE). Scripts in `tools/`: [MIT](tools/LICENSE). You may reuse and adapt both, including for teaching.
- `data/world_tourism.csv` comes from the World Bank (CC BY 4.0). See [data/README.md](data/README.md).
- Map backgrounds in the pictures: © Mapbox, © OpenStreetMap contributors.
- The topic order follows an 18-part classroom exercise set written for Tableau 10 in 2017. None of its text, pictures or data is included.
- This is an independent project. It isn't made or endorsed by Tableau or Salesforce. Superstore is Tableau's sample data, so it's linked rather than copied here.
