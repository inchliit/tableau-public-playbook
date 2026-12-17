# Answer key

**Your numbers may be different, and still right.** These answers come from the Superstore edition with orders from 2014 to 2017. Tableau updates the dates in its sample file. To get the answers for your copy:

```
pip install -r tools/requirements.txt
python tools/answer_key.py "path/to/Sample - Superstore.xls"
```

In the questions, "first year" means the earliest year in your file, and "last year" means the latest.

## Superstore workshops

| Workshop | Question | Answer |
|---|---|---|
| 1 | Segment with the highest sales | Consumer, $1,161,401 |
| 1 | Where Home Office beat Corporate | Technology, 2014 |
| 2 | Least profitable state | Texas, -$25,729 |
| 2 | State with the most returned orders | California, 127 orders |
| 4 | Customers on the list (half or more returned) | 10 (strictly more than half: 3) |
| 4 | Region with the most returned orders on the list | West, 10 orders |
| 5 | Bottom 2 and top 2 by sales | bottom: Fasteners, Art; top: Phones, Chairs |
| 5 | Profit ratio for Supplies | -2.5% |
| 7 | State with the fewest customers | Wyoming, 1 |
| 7 | States with at least 100 customers | 12 |
| 7 | Sales goal for Texas | $204,226 |
| 8 | Q4 2014 against its own year, then against all years | +976; +504 |
| 8 | Quarter furthest above its own year's average | Q4 2017, +1,577 |
| 9 | West state with only one product | Wyoming |
| 9 | East, 2017: top product by sales, then by profit | Canon imageCLASS 2200 Advanced Copier, $21,700; Canon imageCLASS 2200 Advanced Copier, $8,960 |
| 10 | Customers with exactly 4 orders | 96 |
| 10 | Most profitable customer | Tamara Chand, $8,981, 5 orders |
| 12 | Exponential trend: R-squared | 0.2676 (p = 0.0002) |
| 12 | Polynomial trend, degree 3: p-value | 0.0006 (R-squared 0.3247) |
| 12 | Lowest and highest month | Feb 2014, $4,520; Nov 2017, $118,448 |
| 13 | State with the biggest share of sales | California, 19.9% |
| 13 | New York, Corporate: profit ratio | 21.2% |
| 14 | East region sales in 2014 | $128,680 |
| 14 | Central region, Binders, 2016: profit ratio | 20.8% |
| 15 | August 2014: best-selling category | Office Supplies, $11,379 |
| 15 | Best month of 2015 by profit ratio | March, 25.1% |
| 16 | Sub-Category with the lowest profit | Tables, -$17,725 |
| 16 | Customer with the highest sales | Sean Miller, $25,043 |
| 17 | Central region: total profit | $39,706 |
| 17 | South region: lowest-selling sub-category | Fasteners, $503 |

The table is the output of the tool. The same numbers appeared in Tableau Public wherever its charts showed them; [VALIDATION.md](VALIDATION.md) has the details.

**Workshop 8, question 3.** The all-years average. When sales grow, early years pull that average down, so late quarters look better against it.

**Workshop 12, question 3.** The polynomial explains more (about 32% against 27%), but neither is a good fit. About two thirds of the month-to-month movement is left unexplained, mostly because sales rise sharply at the end of each year.

## Workshop 3: Blending

These use the files in `data/`, so your numbers should match exactly.

| Category | Average vendor price |
|---|---|
| Laptops | $903.06 |
| Phones | $636.24 |
| Cameras | $609.25 |
| Tablets | $404.16 |
| Headphones | $194.28 |
| Footwear | $134.06 |
| Menswear | $75.81 |
| Womenswear | $56.33 |
| Coffee & Tea | $18.34 |
| Snacks | $6.57 |
| Fresh Produce | $3.34 |

1. Laptops, Phones and Cameras are above $500.
2. Tablets are cheaper than Laptops.

If your bars are 24 times larger, you have a sum instead of an average.

## Workshop 6: Titles, captions and tooltips

There's no fixed answer. Show the chart to someone for ten seconds, hide it, and ask what it said.

## Workshop 11: Clustering

In our test, Tableau made three clusters plus Not Clustered:

- **A large group** with low spending per person. It covers most of Africa, Latin America and South Asia.
- **A middle group** with older populations and moderate spending. It includes the United States, Australia, Japan and much of Europe.
- **A small group** with very high spending per person. It includes Norway.

For question 2, the middle group is a reasonable choice: many people and real spending. The small group also works for a luxury product. What counts is that you support it with the averages from Describe Clusters.

## Workshop 18: Sharing

1. A screenshot or PDF is safest, as long as the picture itself shows nothing private. The CSV and the `.twbx` both contain the underlying data, so send them only to someone allowed to have all of it. Don't publish confidential data.
2. No. For Excel and CSV files, Tableau Public doesn't refresh automatically. You have to publish again. Google Sheets is the exception: it [refreshes about once a day](https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm).
