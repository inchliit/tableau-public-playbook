# Tableau Public Playbook

Eighteen hands-on workshops that take you from your first chart to an interactive dashboard, using only the **free** Tableau Public app.

### [Open the playbook](https://inchliit.github.io/tableau-public-playbook/)

It runs in your browser, on a computer or phone. Tick off steps, copy formulas and compare your chart with the picture. Type your answers and email them to turn on the right ones, one workshop at a time, or compile them all into one email. There's no account, and your progress is saved only in your browser.

Most Tableau course material is written for the paid Desktop edition, so some steps fail in the free one: menus are missing, the built-in sample data isn't there, and saved work can stop opening. Every workshop here was followed step by step in Tableau Public and rewritten where it didn't work.

![The dashboard you build in Workshop 17](images/17.png)

## Start here

1. [Open the playbook](https://inchliit.github.io/tableau-public-playbook/) and do the one-time setup: install Tableau Public, get the sample data, and save a starter workbook.
2. Work through the workshops in order.

Prefer plain pages? Everything is here too: [setup](SETUP.md) and the workshops below. Answers are only in the app.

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

## Four things to know first

- **Anything you publish to Tableau Public is visible to everyone on the internet.** Never publish customer names, email addresses or company data. You can do all 18 workshops without publishing.
- **It isn't for paid work.** Tableau says the Public edition is [not for commercial use](https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm). For paid work or private data, look at Tableau Desktop Free Edition or a paid licence.
- **Save as `.twbx`, not `.twb`.** Save As offers `.twb` first, and a `.twb` made in Tableau Public can stop opening later. [Setup](SETUP.md#4-save-it-the-safe-way) explains why.
- **Your numbers depend on your Superstore file.** The playbook has answers for the current file (2023 to 2026) and the older one (2014 to 2017). If Tableau updates it again, [`tools/answer_key.py`](tools/answer_key.py) works out most answers for your copy.

## How it was checked

Tested in Tableau Public 2024.2 on Windows in December 2026. Newer versions and the Mac app were not tested, so a menu may sit somewhere slightly different. [VALIDATION.md](VALIDATION.md) lists what was tested for each workshop, what was not, and what had to change.

Found a step that doesn't work? Please open an issue with your Tableau version and the workshop number.

## Change it or host your own

The app is plain HTML, CSS and JavaScript, with no packages to install. To use it offline, download the project and open `index.html`.

The workshop text lives in `workshops/`, and the answers and settings in `content/`. After editing any of them, rebuild the app's content:

```
pip install -r tools/requirements.txt
python tools/build_app.py
```

To host your own copy:

1. Fork this project and put your own email address in `content/settings.json`. Leave it empty to show answers without emailing.
2. Replace `inchliit.github.io/tableau-public-playbook` with your own site's address in `README.md`, `index.html` and every file in `workshops/`. Otherwise those links open this copy, and answers sent from here come to us. Also change `REPO` in `tools/build_app.py` to your project's address, so problem reports come to you.
3. Rebuild, commit everything including `app/content.js`, and turn on GitHub Pages for the `main` branch.

**If you teach with it:** the learner's own email app sends the message, and the app then asks them to confirm. It can't see whether the email was really sent, and anyone who searches this public project can find the answers. Treat the lock as a reminder to try first, not as exam security.

## Licence and credits

- Text, pictures and made-up data: [CC BY 4.0](LICENSE). Code for the [app](app/LICENSE) and [tools](tools/LICENSE): MIT. You may reuse and adapt both, including for teaching.
- `data/world_tourism.csv` comes from the World Bank (CC BY 4.0). See [data/README.md](data/README.md).
- Map backgrounds in the pictures: © Mapbox, © OpenStreetMap contributors.
- The workshops are based on an 18-part classroom exercise set written for Tableau 10 in 2017. They follow its topics and charts, and keep many of its sheet names, short formulas and questions. The instructions and explanations were rewritten, and its pictures and data files are not included. CC BY covers what was written for this project.
- This is an independent project. It isn't made or endorsed by Tableau or Salesforce. Superstore is Tableau's sample data, so it's linked rather than copied here.
