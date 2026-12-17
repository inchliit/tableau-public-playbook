# Workshop 11: Clustering

**Goal:** let Tableau sort countries into groups with similar populations and travel spending.

**Use:** `data/world_tourism.csv` (a new workbook)

## The situation

A travel company wants to advertise in a few new countries. Before choosing, it wants to see which countries resemble each other in urban population, share of older people, and spending on trips abroad.

## Build it

1. Open Tableau Public. Under **Connect**, click **Text file** and choose `world_tourism.csv`. If Tableau is already open, choose **File > New** and click **Connect to Data** first.
2. Go to Sheet 1 and double-click **Country**. A map appears. If it doesn't, right-click Country and choose **Geographic Role > Country/Region**.
3. Set the mark type to **Map**.
4. Create a calculated field named `Tourism Per Capita`:

   ```
   SUM([Tourism Outbound (US$)])
   / SUM(IF NOT ISNULL([Tourism Outbound (US$)]) THEN [Population Total] END)
   ```

   The second line counts population only for years that have a tourism figure, so gaps don't pull the result down.

5. Drag **Population Urban**, **Population 65+ (% of total)** and **Tourism Per Capita** to **Detail**.
6. Right-click each of the two green **Population** pills and choose **Measure > Average**. Leave the blue **Country** pill as it is.
7. Open the **Analytics** pane, next to the Data pane, and drag **Cluster** onto the map, or double-click it. Close the small window that opens.
8. Right-click the **Clusters** pill on the Marks card and choose **Describe Clusters…** to see the averages for each group.
9. Name the sheet `Clustering` and save as `.twbx`.

![World map coloured by cluster](../images/11.png)

## Questions

1. What does each cluster have in common? Use **Describe Clusters** and give each one a short name.
2. Which cluster would you advertise to, and why?

There's no single right answer to question 2. A good answer uses numbers from Describe Clusters.

## Good to know

- **"Not Clustered" means missing data.** 41 economies, including Canada, China, Spain, Sweden and the United Kingdom, have no tourism figure for these years in the World Bank data.
- **"2 unknown" in the corner** means Tableau couldn't place two names on its map. That's expected with this file.
- Your colours and group numbers may differ from the picture. Compare the members, not the colours.
- Clustering finds groups. It doesn't tell you why they exist or whether they matter.

[Send your answers in the app](https://inchliit.github.io/tableau-public-playbook/#/11) · [All workshops](../README.md#workshops) · Next: [Trends and forecasts](12-trends-and-forecasts.md)
