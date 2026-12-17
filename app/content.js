// Written by tools/build_app.py. Don't edit by hand. Text: CC BY 4.0, see ../LICENSE.
window.PLAYBOOK = {
 "repo": "https://github.com/inchliit/tableau-public-playbook",
 "submitTo": "jilpalisoc@asklexph.com",
 "groups": [
  [
   "Data and basics",
   1,
   4
  ],
  [
   "Refine and calculate",
   5,
   8
  ],
  [
   "Explore",
   9,
   13
  ],
  [
   "Tables, controls and dashboards",
   14,
   18
  ]
 ],
 "workshops": [
  {
   "n": 1,
   "title": "Your first view",
   "practise": "Rows, Columns, mark types, colour",
   "goal": "<p>Compare three customer segments across product categories and years in one chart.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A shop sells furniture, office supplies and technology to home buyers, companies and home offices. The owner wants one page that shows who buys what, and how it changed each year.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Drag <b class=\"pill dim\">Category</b> to <b class=\"shelf\">Rows</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Drag <b class=\"pill dim\">Order Date</b> to <b class=\"shelf\">Columns</b>. Tableau shows it as a year.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Drag <b class=\"pill dim\">Segment</b> to <b class=\"shelf\">Columns</b>, to the right of the year.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Drag <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Rows</b>, to the right of Category.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>On the Marks card, open the mark type list and choose <b>Line</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Drag <b class=\"pill dim\">Order Date</b> to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Double-click the sheet's tab at the bottom and name it <code>Annual Sales</code>. Save as <code>.twbx</code>.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/01.png\" alt=\"Lines of sales by segment for each category and year\" loading=\"lazy\"></button><figcaption>Lines of sales by segment for each category and year</figcaption></figure>\n",
   "count": 7,
   "questions": [
    {
     "q": "<p>Which segment has the highest sales over all the years?</p>\n",
     "hint": "<p>make a new sheet with only Segment and Sales.</p>\n",
     "new": {
      "a": "Consumer, with sales of $1,170,660.",
      "has": [
       "consumer"
      ]
     },
     "old": {
      "a": "Consumer, with sales of $1,161,401.",
      "has": [
       "consumer"
      ]
     }
    },
    {
     "q": "<p>In which year and category did Home Office sell more than Corporate?</p>\n",
     "hint": "",
     "new": {
      "a": "Technology in 2023. Home Office sold about $46,800 and Corporate about $35,400.",
      "has": [
       "tech",
       "2023"
      ]
     },
     "old": {
      "a": "Technology in 2014.",
      "has": [
       "tech",
       "2014"
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<p>A line suggests movement from one point to the next, but segments have no natural order. Switch the mark type to <b>Bar</b> and decide which version is easier to read.</p>\n"
    ]
   ],
   "words": "Workshop 1: Your first view Goal: compare three customer segments across product categories and years in one chart. Use: superstore-starter.twbx The situation A shop sells furniture, office supplies and technology to home buyers, companies and home offices. The owner wants one page that shows who buys what, and how it changed each year. Build it Drag Category to Rows . Drag Order Date to Columns . Tableau shows it as a year. Drag Segment to Columns , to the right of the year. Drag Sales to Rows , to the right of Category. On the Marks card, open the mark type list and choose Line . Drag Order Date to Color . Double-click the sheet's tab at the bottom and name it Annual Sales . Save as .twbx . Questions Which segment has the highest sales over all the years? In which year and category did Home Office sell more than Corporate? Hint for question 1: make a new sheet with only Segment and Sales. Good to know A line suggests movement from one point to the next, but segments have no natural order. Switch the mark type to Bar and decide which version is easier to read."
  },
  {
   "n": 2,
   "title": "Joins",
   "practise": "Combining sheets, inner and left joins, extracts",
   "goal": "<p>Combine three sheets of one Excel file to see profit, manager and returns for each state or province.</p>",
   "use": "<p>The Superstore Excel file (a new workbook, not the starter)</p>",
   "situation": "<p>An operations lead wants to know which places lose money, who manages them, and whether returns are part of the story. Those facts sit in three sheets: Orders, People and Returns.</p>\n",
   "before": [],
   "steps": "<p><b>Join the sheets</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Choose <b class=\"menu\">File <i aria-label=\"then\">›</i> New</b>. In the new window, click <b>Connect to Data</b>, choose <b>Microsoft Excel</b> and open the Superstore file.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Drag <b>Orders</b> to the canvas.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div><b>Double-click the Orders box.</b> This opens the area where joins are made.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Drag <b>People</b> into this area, to the right of Orders. Click the circles between them and choose <b>Inner</b>, matched on <b class=\"pill dim\">Region</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Drag <b>Returns</b> in, also to the right of Orders. Click the new circles and choose <b>Left</b>, matched on <b class=\"pill dim\">Order ID</b>. Below the canvas it should now say 10194 rows (9994 for the older file).</div></li>\n</ol>\n<p>Inner keeps only rows found in both sheets. Left keeps every order, even the ones with no return.</p>\n<p><b>Build the view</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Go to Sheet 1. Drag <b class=\"pill dim\" data-new=\"State/Province\" data-old=\"State\">State/Province</b> to <b class=\"shelf\">Rows</b>, then <b class=\"pill dim\" data-new=\"Regional Manager\" data-old=\"Person\">Regional Manager</b> to its right.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Drag <b class=\"pill mea\">Profit</b> to <b class=\"shelf\">Columns</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Click the sort-descending button on the toolbar.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Hold down the <b>right</b> mouse button and drag <b class=\"pill dim\">Order ID (Returns)</b> to <b class=\"shelf\">Columns</b>, to the right of Profit. In the <b>Drop Field</b> window, choose <b>CNTD(Order ID (Returns))</b> and click <b>OK</b>. CNTD means count distinct: each order is counted once.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>On the Marks card, click <b>All</b> at the top. Then click <b class=\"shelf\">Label</b> and tick <b>Show mark labels</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"10\" aria-label=\"Step 11 done\"><span>11</span></button><div>Name the sheet <code>Profit by State</code>. Save as <code>.twbx</code>.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/02.png\" alt=\"Profit and number of returned orders for each state\" loading=\"lazy\"></button><figcaption>Profit and number of returned orders for each state</figcaption></figure>\n",
   "count": 11,
   "questions": [
    {
     "q": "<p>Which state or province is the least profitable?</p>\n",
     "hint": "",
     "all": {
      "a": "Texas, with a loss of $25,729.",
      "has": [
       [
        "texas",
        "tx\\b"
       ]
      ]
     }
    },
    {
     "q": "<p>Customers in which state or province returned the most orders?</p>\n",
     "hint": "",
     "all": {
      "a": "California, with 127 returned orders.",
      "has": [
       [
        "calif",
        "ca\\b"
       ]
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b>If you drag Order ID (Returns) with the left button</b>, you get a blue pill in front of Profit. Right-click it, choose <b class=\"menu\">Measure <i aria-label=\"then\">›</i> Count (Distinct)</b>, then drag it to the right of Profit.</li>\n<li><b>If you skip step 3</b>, Tableau makes a <em>relationship</em>, which is a looser link. It's fine for many jobs, but it isn't a join.</li>\n<li><b>Don't drop People underneath Orders.</b> That stacks the rows of one sheet under the other, which is called a union.</li>\n<li><b>Check for doubled rows.</b> A join can repeat orders and inflate totals. This one doesn't: the current file has 10,194 rows before and after.</li>\n</ul>\n"
    ],
    [
     "Tableau Public note: extracts",
     "<p>Many courses add a step here: create an extract with an incremental refresh. <b>You can't do that in Tableau Public.</b> There's no Extract Data command and no Live/Extract switch, because the app always makes its own extract when you save or publish.</p>\n<p>It's still worth knowing the idea. An <em>extract</em> is a fast copy of your data. A <em>full refresh</em> copies everything again. An <em>incremental refresh</em> adds only rows newer than the last one, usually by date, so it misses edits to old rows. To practise it you need paid Tableau.</p>\n"
    ]
   ],
   "words": "Workshop 2: Joins Goal: combine three sheets of one Excel file to see profit, manager and returns for each state or province. Use: the Superstore Excel file (a new workbook, not the starter) The situation An operations lead wants to know which places lose money, who manages them, and whether returns are part of the story. Those facts sit in three sheets: Orders, People and Returns. Build it Join the sheets Choose File > New . In the new window, click Connect to Data , choose Microsoft Excel and open the Superstore file. Drag Orders to the canvas. Double-click the Orders box. This opens the area where joins are made. Drag People into this area, to the right of Orders. Click the circles between them and choose Inner , matched on Region . Drag Returns in, also to the right of Orders. Click the new circles and choose Left , matched on Order ID . Below the canvas it should now say 10194 rows (9994 for the older file). Inner keeps only rows found in both sheets. Left keeps every order, even the ones with no return. Build the view Go to Sheet 1. Drag State/Province to Rows , then Regional Manager to its right. Drag Profit to Columns . Click the sort-descending button on the toolbar. Hold down the right mouse button and drag Order ID (Returns) to Columns , to the right of Profit. In the Drop Field window, choose CNTD(Order ID (Returns)) and click OK . CNTD means count distinct: each order is counted once. On the Marks card, click All at the top. Then click Label and tick Show mark labels . Name the sheet Profit by State . Save as .twbx . Questions Which state or province is the least profitable? Customers in which state or province returned the most orders? Good to know If you drag Order ID (Returns) with the left button , you get a blue pill in front of Profit. Right-click it, choose Measure > Count (Distinct) , then drag it to the right of Profit. If you skip step 3 , Tableau makes a relationship , which is a looser link. It's fine for many jobs, but it isn't a join. Don't drop People underneath Orders. That stacks the rows of one sheet under the other, which is called a union. Check for doubled rows. A join can repeat orders and inflate totals. This one doesn't: the current file has 10,194 rows before and after. Tableau Public note: extracts Many courses add a step here: create an extract with an incremental refresh. You can't do that in Tableau Public. There's no Extract Data command and no Live/Extract switch, because the app always makes its own extract when you save or publish. It's still worth knowing the idea. An extract is a fast copy of your data. A full refresh copies everything again. An incremental refresh adds only rows newer than the last one, usually by date, so it misses edits to old rows. To practise it you need paid Tableau."
  },
  {
   "n": 3,
   "title": "Blending",
   "practise": "Linking two separate data sources",
   "goal": "<p>Link two separate files on a field that has a different name in each.</p>",
   "use": "<p><a class=\"file\" href=\"data/product_catalog.csv\" download>product_catalog.csv</a> and <a class=\"file\" href=\"data/vendor_prices.csv\" download>vendor_prices.csv</a> (a new workbook)</p>",
   "situation": "<p>A buyer keeps the product categories in one file and the price quotes from four vendors in another. They want the average quoted price for each category.</p>\n",
   "before": [],
   "steps": "<p><b>Connect both files</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Open Tableau Public. Under <b>Connect</b>, click <b>Text file</b> and choose <code>product_catalog.csv</code>. If Tableau is already open, choose <b class=\"menu\">File <i aria-label=\"then\">›</i> New</b> and click <b>Connect to Data</b> first.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Go to Sheet 1. Choose <b class=\"menu\">Data <i aria-label=\"then\">›</i> New Data Source</b>, click <b>Text file</b>, and choose <code>vendor_prices.csv</code>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Go back to Sheet 1. The Data pane now lists both sources at the top.</div></li>\n</ol>\n<p><b>Tell Tableau what matches</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Choose <b class=\"menu\">Data <i aria-label=\"then\">›</i> Edit Blend Relationships…</b></div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Set the primary source to <code>product_catalog</code>. Choose <b>Custom</b>, then <b>Add…</b></div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Match <b class=\"pill dim\">Category Name</b> with <b class=\"pill dim\">Product Group</b>. Click <b>OK</b> twice.</div></li>\n</ol>\n<p><b>Build the view</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Click <code>product_catalog</code> in the Data pane. Drag <b class=\"pill dim\">Category Name</b> to <b class=\"shelf\">Rows</b>. This makes it the primary source.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Click <code>vendor_prices</code>. Look at the link icon beside <b class=\"pill dim\">Product Group</b>. A plain chain means the link is on. If the chain has a line through it, click it once.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Drag <b class=\"pill mea\">Vendor Item Price</b> to <b class=\"shelf\">Columns</b>. Right-click the pill and choose <b class=\"menu\">Measure <i aria-label=\"then\">›</i> Average</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>Drag <b class=\"pill dim\">Dept ID</b> to <b class=\"shelf\">Color</b>. If you get a colour gradient, right-click the pill and choose <b>Discrete</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"10\" aria-label=\"Step 11 done\"><span>11</span></button><div>Turn on mark labels and name the sheet <code>Item Price by Category</code>. Save as <code>.twbx</code>.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/03.png\" alt=\"Average vendor price for each category, coloured by department\" loading=\"lazy\"></button><figcaption>Average vendor price for each category, coloured by department</figcaption></figure>\n",
   "count": 11,
   "questions": [
    {
     "q": "<p>Which categories have an average vendor price above $500?</p>\n",
     "hint": "",
     "all": {
      "a": "Laptops ($903.06), Phones ($636.24) and Cameras ($609.25).",
      "has": [
       "laptop",
       "phone",
       "camera"
      ],
      "not": [
       "tablet",
       "headphone"
      ]
     }
    },
    {
     "q": "<p>Which is cheaper on average, Laptops or Tablets?</p>\n",
     "hint": "",
     "all": {
      "a": "Tablets, at $404.16. Laptops average $903.06. If your bars are 24 times larger, you have a sum instead of an average.",
      "has": [
       "tablet"
      ],
      "not": [
       "laptops?,?( is| are| costs?)?( the)? (cheaper|less|lower|not)",
       "tablets?( is| are| costs?)?( the)? more"
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b>Why average?</b> Each category has six items with four quotes each, so 24 prices. A sum would add all 24 together and make Laptops look like a $21,674 purchase.</li>\n<li><b>Always check what you matched.</b> Two fields can link without an error and still mean different things. If an ID number in one table is just a row counter, matching on it gives a neat chart with the wrong prices. Pick one category and check it against the file by hand.</li>\n<li><b>Blend or join?</b> A join combines rows first, then adds up. A blend adds up each source first, then lines up the results.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 3: Blending Goal: link two separate files on a field that has a different name in each. Use: data/product_catalog.csv and data/vendor_prices.csv (a new workbook) The situation A buyer keeps the product categories in one file and the price quotes from four vendors in another. They want the average quoted price for each category. Build it Connect both files Open Tableau Public. Under Connect , click Text file and choose product_catalog.csv . If Tableau is already open, choose File > New and click Connect to Data first. Go to Sheet 1. Choose Data > New Data Source , click Text file , and choose vendor_prices.csv . Go back to Sheet 1. The Data pane now lists both sources at the top. Tell Tableau what matches Choose Data > Edit Blend Relationships… Set the primary source to product_catalog . Choose Custom , then Add… Match Category Name with Product Group . Click OK twice. Build the view Click product_catalog in the Data pane. Drag Category Name to Rows . This makes it the primary source. Click vendor_prices . Look at the link icon beside Product Group . A plain chain means the link is on. If the chain has a line through it, click it once. Drag Vendor Item Price to Columns . Right-click the pill and choose Measure > Average . Drag Dept ID to Color . If you get a colour gradient, right-click the pill and choose Discrete . Turn on mark labels and name the sheet Item Price by Category . Save as .twbx . Questions Which categories have an average vendor price above $500? Which is cheaper on average, Laptops or Tablets? Good to know Why average? Each category has six items with four quotes each, so 24 prices. A sum would add all 24 together and make Laptops look like a $21,674 purchase. Always check what you matched. Two fields can link without an error and still mean different things. If an ID number in one table is just a row counter, matching on it gives a neat chart with the wrong prices. Pick one category and check it against the file by hand. Blend or join? A join combines rows first, then adds up. A blend adds up each source first, then lines up the results."
  },
  {
   "n": 4,
   "title": "Filtering",
   "practise": "Filters that use a formula",
   "goal": "<p>List only the customers who sent back at least half of their orders.</p>",
   "use": "<p>The Superstore Excel file (a new workbook)</p>",
   "situation": "<p>A support team wants to call customers who return a lot. They need a short list, not a chart of everyone.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p>Choose <b class=\"menu\">File <i aria-label=\"then\">›</i> New</b>, click <b>Connect to Data</b>, open the Superstore Excel file and drag <b>Orders</b> to the canvas.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p>Double-click the <b>Orders</b> box and drag <b>Returns</b> in beside it. Click the circles between them and choose <b>Left</b>, matched on <b class=\"pill dim\">Order ID</b>. (<a href=\"#/2\">Workshop 2</a> explains this.)</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>\n<p>Go to Sheet 1 and drag <b class=\"pill dim\">Customer Name</b> to <b class=\"shelf\">Rows</b>. If a <b>Warning</b> window says the field has many members, click <b>Add all members</b>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>\n<p>Drag <b class=\"pill dim\">Customer Name</b> to <b class=\"shelf\">Filters</b>. Open the <b>Condition</b> tab, choose <b>By formula</b>, and enter:</p>\n<div class=\"code\"><pre><code>COUNTD([Order ID (Returns)]) &gt;= COUNTD([Order ID]) / 2\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>\n<p>Click <b>OK</b>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>\n<p>Hold down the <b>right</b> mouse button and drag <b class=\"pill dim\">Order ID</b> to <b class=\"shelf\">Columns</b>. In the <b>Drop Field</b> window, choose <b>CNTD(Order ID)</b> and click <b>OK</b>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>\n<p>Click the sort-descending button.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>\n<p>Drag <b class=\"pill dim\">Region</b> to <b class=\"shelf\">Color</b> and turn on mark labels.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>\n<p>Name the sheet <code>Filtering</code> and save as <code>.twbx</code>.</p>\n</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/04.png\" alt=\"Ten customers with their order counts split by region\" loading=\"lazy\"></button><figcaption>Ten customers with their order counts split by region</figcaption></figure>\n",
   "count": 9,
   "questions": [
    {
     "q": "<p>How many customers are on the list?</p>\n",
     "hint": "",
     "all": {
      "a": "10 customers. With > instead of >=, only 3 are left.",
      "num": 10,
      "tol": 0
     }
    },
    {
     "q": "<p>Which region has the most returned orders from these customers?</p>\n",
     "hint": "<p>right-click the <b>Filtering</b> tab and choose <b>Duplicate</b>. The copy keeps the filter. Drag the pills off Rows and Columns, then put Region on Rows and the distinct count of Order ID (Returns) on Columns.</p>\n",
     "all": {
      "a": "West, with 10 returned orders.",
      "has": [
       "west"
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><code>COUNTD</code> and <code>CNTD</code> count each order once, even when it has several lines.</li>\n<li><code>&gt;=</code> means <em>at least</em> half. Change it to <code>&gt;</code> for <em>more than</em> half and the list gets much shorter. When someone gives you a rule in words, check which one they mean.</li>\n<li>A customer with one order who returned it is at 100%. Think about adding a minimum number of orders.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 4: Filtering Goal: list only the customers who sent back at least half of their orders. Use: the Superstore Excel file (a new workbook) The situation A support team wants to call customers who return a lot. They need a short list, not a chart of everyone. Build it Choose File > New , click Connect to Data , open the Superstore Excel file and drag Orders to the canvas. Double-click the Orders box and drag Returns in beside it. Click the circles between them and choose Left , matched on Order ID . ( Workshop 2 explains this.) Go to Sheet 1 and drag Customer Name to Rows . If a Warning window says the field has many members, click Add all members . Drag Customer Name to Filters . Open the Condition tab, choose By formula , and enter: COUNTD([Order ID (Returns)]) >= COUNTD([Order ID]) / 2 Click OK . Hold down the right mouse button and drag Order ID to Columns . In the Drop Field window, choose CNTD(Order ID) and click OK . Click the sort-descending button. Drag Region to Color and turn on mark labels. Name the sheet Filtering and save as .twbx . Questions How many customers are on the list? Which region has the most returned orders from these customers? Hint for question 2: right-click the Filtering tab and choose Duplicate . The copy keeps the filter. Drag the pills off Rows and Columns, then put Region on Rows and the distinct count of Order ID (Returns) on Columns. Good to know COUNTD and CNTD count each order once, even when it has several lines. >= means at least half. Change it to > for more than half and the list gets much shorter. When someone gives you a rule in words, check which one they mean. A customer with one order who returned it is at 100%. Think about adding a minimum number of orders."
  },
  {
   "n": 5,
   "title": "Groups and sets",
   "practise": "Groups, aliases, top and bottom sets",
   "goal": "<p>Treat three small product lines as one, then highlight the best and worst sellers.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A merchandiser is planning a clearance sale. Envelopes, labels and paper share one shelf, so they should count as one line. They also want the top two and bottom two lines to stand out.</p>\n",
   "before": [],
   "steps": "<p><b>Group the paper products</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Drag <b class=\"pill dim\">Sub-Category</b> to <b class=\"shelf\">Rows</b> and <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Columns</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>In the chart, hold <b>Ctrl</b> (Mac: <b>Command</b>) and click the names Envelopes, Labels and Paper.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Click the paper-clip button on the toolbar. If a small menu opens, choose <b class=\"pill dim\">Sub-Category</b>. The three names become one row.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Right-click the new row's name, choose <b>Edit Alias…</b>, and type <code>Paper Products</code>.</div></li>\n</ol>\n<p><b>Make the sets</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>In the Data pane, right-click <b class=\"pill dim\">Sub-Category (group)</b> and choose <b class=\"menu\">Create <i aria-label=\"then\">›</i> Set…</b></div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Name it <code>Top 2</code>. On the <b>Top</b> tab choose <b>By field</b>, then <b>Top 2</b> by <b class=\"pill mea\">Sales</b>, <b>Sum</b>. Click <b>OK</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Do the same for a set named <code>Bottom 2</code>, choosing <b>Bottom</b> instead.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Hold <b>Ctrl</b> and click both sets. Right-click and choose <b>Create Combined Set…</b> Check that the window lists both <code>Top 2</code> and <code>Bottom 2</code>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Name it <code>Top and Bottom</code>, keep <b>All members in both sets</b>, and click <b>OK</b>.</div></li>\n</ol>\n<p><b>Finish the view</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>Drag <b class=\"pill dim\">Top and Bottom</b> to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"10\" aria-label=\"Step 11 done\"><span>11</span></button><div>Drag <b class=\"pill mea\">Profit Ratio</b> to <b class=\"shelf\">Label</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"11\" aria-label=\"Step 12 done\"><span>12</span></button><div>Name the sheet <code>Sales by Sub-Category</code>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"12\" aria-label=\"Step 13 done\"><span>13</span></button><div><b>Save as <code>workshop-05.twbx</code>.</b> Workshop 6 starts from this file.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/05.png\" alt=\"Sales by product line with the top and bottom two highlighted\" loading=\"lazy\"></button><figcaption>Sales by product line with the top and bottom two highlighted</figcaption></figure>\n",
   "count": 13,
   "questions": [
    {
     "q": "<p>Which two product lines have the lowest sales?</p>\n",
     "hint": "",
     "all": {
      "a": "Fasteners (the lowest) and Art.",
      "has": [
       "fastener",
       "art"
      ]
     }
    },
    {
     "q": "<p>What is the profit ratio for Supplies, and what does its sign tell you?</p>\n",
     "hint": "",
     "all": {
      "a": "-2.5%. The minus sign means Supplies lose money: for every $100 sold, the shop loses about $2.50.",
      "num": -2.5,
      "tol": 0.05
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<p>A <b>group</b> is a fixed list that you choose. It doesn't update by itself, but you can change it: right-click it and choose <b>Edit Group…</b> A <b>set</b> sorts items into &quot;in&quot; or &quot;out&quot;, and can update itself when the data changes.</p>\n"
    ]
   ],
   "words": "Workshop 5: Groups and sets Goal: treat three small product lines as one, then highlight the best and worst sellers. Use: superstore-starter.twbx The situation A merchandiser is planning a clearance sale. Envelopes, labels and paper share one shelf, so they should count as one line. They also want the top two and bottom two lines to stand out. Build it Group the paper products Drag Sub-Category to Rows and Sales to Columns . In the chart, hold Ctrl (Mac: Command ) and click the names Envelopes, Labels and Paper. Click the paper-clip button on the toolbar. If a small menu opens, choose Sub-Category . The three names become one row. Right-click the new row's name, choose Edit Alias… , and type Paper Products . Make the sets In the Data pane, right-click Sub-Category (group) and choose Create > Set… Name it Top 2 . On the Top tab choose By field , then Top 2 by Sales , Sum . Click OK . Do the same for a set named Bottom 2 , choosing Bottom instead. Hold Ctrl and click both sets. Right-click and choose Create Combined Set… Check that the window lists both Top 2 and Bottom 2 . Name it Top and Bottom , keep All members in both sets , and click OK . Finish the view Drag Top and Bottom to Color . Drag Profit Ratio to Label . Name the sheet Sales by Sub-Category . Save as workshop-05.twbx . Workshop 6 starts from this file. Questions Which two product lines have the lowest sales? What is the profit ratio for Supplies, and what does its sign tell you? Good to know A group is a fixed list that you choose. It doesn't update by itself, but you can change it: right-click it and choose Edit Group… A set sorts items into \"in\" or \"out\", and can update itself when the data changes."
  },
  {
   "n": 6,
   "title": "Titles, captions and tooltips",
   "practise": "Making a chart ready to present",
   "goal": "<p>Turn a working chart into one a stranger can understand.</p>",
   "use": "<p><code>workshop-05.twbx</code>, the file you saved in <a href=\"#/5\">Workshop 5</a></p>",
   "situation": "<p>Your clearance chart is going on a screen in a board meeting. Nobody there has seen it before, and you won't be beside every viewer to explain it.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Open <code>workshop-05.twbx</code> and go to <code>Sales by Sub-Category</code>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Double-click the title. Replace it with a sentence that says what the chart shows, for example <code>Phones and Chairs lead sales; Fasteners and Art trail</code>. Click <b>OK</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Choose <b class=\"menu\">Worksheet <i aria-label=\"then\">›</i> Show Caption</b>. A text box appears under the chart.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Double-click the caption. Write where the data comes from and the years it covers.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Click <b class=\"shelf\">Tooltip</b> on the Marks card. If <b class=\"pill mea\">Profit Ratio</b> isn't in the text, drag it from the Data pane to <b class=\"shelf\">Tooltip</b> first.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Select the Profit Ratio line, make it bold and change its colour. Delete any line the reader doesn't need. Click <b>OK</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Choose <b class=\"menu\">Format <i aria-label=\"then\">›</i> Shading…</b> and give the worksheet a very light background.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Hover over a bar to check the tooltip, then save.</div></li>\n</ol>\n<p>There's no result picture for this one, because your wording and colours will be your own.</p>\n",
   "count": 8,
   "questions": [
    {
     "q": "<p>Cover the title with your hand. Can someone still tell what the chart is about?</p>\n",
     "hint": "",
     "all": {
      "a": "There's no fixed answer. Show the chart to someone for ten seconds, hide it, and ask what it said."
     }
    },
    {
     "q": "<p>Does the caption say where the numbers come from?</p>\n",
     "hint": "",
     "all": {
      "a": "A good caption names the file and the years it covers, for example: Tableau sample Superstore data, orders from 2023 to 2026."
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li>A title that states the finding helps more than one that names the fields.</li>\n<li>Keep the background pale. Labels need strong contrast to stay readable on a projector.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 6: Titles, captions and tooltips Goal: turn a working chart into one a stranger can understand. Use: workshop-05.twbx , the file you saved in Workshop 5 The situation Your clearance chart is going on a screen in a board meeting. Nobody there has seen it before, and you won't be beside every viewer to explain it. Build it Open workshop-05.twbx and go to Sales by Sub-Category . Double-click the title. Replace it with a sentence that says what the chart shows, for example Phones and Chairs lead sales; Fasteners and Art trail . Click OK . Choose Worksheet > Show Caption . A text box appears under the chart. Double-click the caption. Write where the data comes from and the years it covers. Click Tooltip on the Marks card. If Profit Ratio isn't in the text, drag it from the Data pane to Tooltip first. Select the Profit Ratio line, make it bold and change its colour. Delete any line the reader doesn't need. Click OK . Choose Format > Shading… and give the worksheet a very light background. Hover over a bar to check the tooltip, then save. There's no result picture for this one, because your wording and colours will be your own. Questions Cover the title with your hand. Can someone still tell what the chart is about? Does the caption say where the numbers come from? Good to know A title that states the finding helps more than one that names the fields. Keep the background pale. Labels need strong contrast to stay readable on a projector."
  },
  {
   "n": 7,
   "title": "Calculated fields",
   "practise": "IF logic, level of detail, targets",
   "goal": "<p>Set a different sales goal for strong states and for new ones, and show it next to actual sales.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A sales director splits states in two:</p>\n<ul>\n<li><b>Developing:</b> at least 100 customers. The goal is 20% more sales.</li>\n<li><b>Emerging:</b> fewer than 100 customers. The goal is what sales would be <em>if</em> the state had 100 customers who each spent today's average.</li>\n</ul>\n",
   "before": [],
   "steps": "<p><b>Mark the strong states</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p>Right-click <b class=\"pill dim\" data-new=\"State/Province\" data-old=\"State\">State/Province</b> and choose <b class=\"menu\">Create <i aria-label=\"then\">›</i> Set…</b> Name it <code>States with 100+ Customers</code>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p>On the <b>Condition</b> tab choose <b>By formula</b> and enter:</p>\n<div class=\"code\"><pre><code>COUNTD([Customer Name]) &gt;= 100\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n</ol>\n<p><b>Add three calculated fields</b> (<b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Create Calculated Field…</b>)</p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>\n<p><code>Average sales per customer</code></p>\n<div class=\"code\"><pre><code>AVG({ INCLUDE [Customer Name] : SUM([Sales]) })\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>\n<p><code>Sales Goal</code></p>\n<div class=\"code\"><pre><code>IF MIN([States with 100+ Customers]) = TRUE\nTHEN SUM([Sales]) * 1.2\nELSE 100 * [Average sales per customer]\nEND\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>\n<p><code>Emerging or Developing State</code></p>\n<div class=\"code\"><pre><code>IF COUNTD([Customer Name]) &gt;= 100\nTHEN &quot;Developing State&quot;\nELSE &quot;Emerging State&quot;\nEND\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n</ol>\n<p><b>Build the view</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Drag <b class=\"pill dim\" data-new=\"State/Province\" data-old=\"State\">State/Province</b> to <b class=\"shelf\">Rows</b> and <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Columns</b>. Sort descending.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Drag <b class=\"pill dim\">Customer Name</b> to <b class=\"shelf\">Rows</b>, to the right of State/Province. If a <b>Warning</b> window says the field has many members, click <b>Add all members</b>. You get a very long list for a moment. Right-click the <b class=\"pill dim\">Customer Name</b> pill, choose <b class=\"menu\">Measure <i aria-label=\"then\">›</i> Count (Distinct)</b>, then right-click it again and choose <b>Discrete</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Set the mark type to <b>Bar</b>. Drag <b class=\"pill dim\">Emerging or Developing State</b> to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Drag <b class=\"pill mea\">Sales Goal</b> to <b class=\"shelf\">Detail</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>Right-click the <b class=\"pill mea\">Sales</b> axis and choose <b>Add Reference Line</b>. Set the scope to <b>Per Cell</b>, the value to <b class=\"pill mea\">Sales Goal</b>, and the label to <b>None</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"10\" aria-label=\"Step 11 done\"><span>11</span></button><div>Name the sheet <code>Developing and Emerging States</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/07.png\" alt=\"Bars of actual sales with a line for each state's goal\" loading=\"lazy\"></button><figcaption>Bars of actual sales with a line for each state's goal</figcaption></figure>\n<p><b>Shortcut:</b> with State/Province, Sales and Sales Goal in the view, <b class=\"menu\">Show Me <i aria-label=\"then\">›</i> bullet graph</b> builds something similar. If the bar and the line are the wrong way round, right-click the axis and choose <b>Swap Reference Line Fields</b>.</p>\n",
   "count": 11,
   "questions": [
    {
     "q": "<p>Which states or provinces have the fewest customers, and how many do they have?</p>\n",
     "hint": "",
     "new": {
      "a": "Six places have 1 customer each: Wyoming, New Brunswick, Newfoundland and Labrador, Nova Scotia, Prince Edward Island and Saskatchewan.",
      "has": [
       [
        "wyoming",
        "wy\\b"
       ],
       [
        "brunswick",
        "nb\\b"
       ],
       [
        "newfoundland",
        "nl\\b"
       ],
       [
        "nova",
        "ns\\b"
       ],
       [
        "edward",
        "pei?\\b"
       ],
       [
        "saskatchewan",
        "sk\\b"
       ]
      ]
     },
     "old": {
      "a": "Wyoming, with 1 customer.",
      "has": [
       [
        "wyoming",
        "wy\\b"
       ]
      ]
     }
    },
    {
     "q": "<p>How many states or provinces have at least 100 customers?</p>\n",
     "hint": "",
     "all": {
      "a": "12. Arizona makes it with exactly 100.",
      "num": 12,
      "tol": 0
     }
    },
    {
     "q": "<p>What is the goal for Texas?</p>\n",
     "hint": "",
     "all": {
      "a": "$204,226, which is 20% more than actual sales of $170,188.",
      "num": 204226
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b>Build the set on State/Province, not on Customer Name.</b> A set on Customer Name looks at one customer at a time, so the count is always 1 and the set is empty. Small states still look right, but every state with 100 or more customers gets the wrong goal. If a goal is <em>lower</em> than current sales for a big state, this is usually why.</li>\n<li><b>Use <code>COUNTD</code>, not <code>COUNT</code>.</b> <code>COUNT</code> counts order lines, so a busy customer is counted many times.</li>\n<li><code>INCLUDE</code> works out sales per customer first, then averages them for each state.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 7: Calculated fields Goal: set a different sales goal for strong states and for new ones, and show it next to actual sales. Use: superstore-starter.twbx The situation A sales director splits states in two: Developing: at least 100 customers. The goal is 20% more sales. Emerging: fewer than 100 customers. The goal is what sales would be if the state had 100 customers who each spent today's average. Build it Mark the strong states Right-click State/Province and choose Create > Set… Name it States with 100+ Customers . On the Condition tab choose By formula and enter: COUNTD([Customer Name]) >= 100 Add three calculated fields ( Analysis > Create Calculated Field… ) Average sales per customer AVG({ INCLUDE [Customer Name] : SUM([Sales]) }) Sales Goal IF MIN([States with 100+ Customers]) = TRUE THEN SUM([Sales]) * 1.2 ELSE 100 * [Average sales per customer] END Emerging or Developing State IF COUNTD([Customer Name]) >= 100 THEN \"Developing State\" ELSE \"Emerging State\" END Build the view Drag State/Province to Rows and Sales to Columns . Sort descending. Drag Customer Name to Rows , to the right of State/Province. If a Warning window says the field has many members, click Add all members . You get a very long list for a moment. Right-click the Customer Name pill, choose Measure > Count (Distinct) , then right-click it again and choose Discrete . Set the mark type to Bar . Drag Emerging or Developing State to Color . Drag Sales Goal to Detail . Right-click the Sales axis and choose Add Reference Line . Set the scope to Per Cell , the value to Sales Goal , and the label to None . Name the sheet Developing and Emerging States and save. Shortcut: with State/Province, Sales and Sales Goal in the view, Show Me > bullet graph builds something similar. If the bar and the line are the wrong way round, right-click the axis and choose Swap Reference Line Fields . Questions Which states or provinces have the fewest customers, and how many do they have? How many states or provinces have at least 100 customers? What is the goal for Texas? Good to know Build the set on State/Province, not on Customer Name. A set on Customer Name looks at one customer at a time, so the count is always 1 and the set is empty. Small states still look right, but every state with 100 or more customers gets the wrong goal. If a goal is lower than current sales for a big state, this is usually why. Use COUNTD , not COUNT . COUNT counts order lines, so a busy customer is counted many times. INCLUDE works out sales per customer first, then averages them for each state."
  },
  {
   "n": 8,
   "title": "Table calculations",
   "practise": "Window averages and what they compute over",
   "goal": "<p>Compare each quarter with two averages: its own year's, and all years'.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>An analyst is asked whether a quarter was good. That depends on what you compare it with, so they want both comparisons side by side.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p>Create a calculated field named <code>This Year Avg Difference</code>:</p>\n<div class=\"code\"><pre><code>SUM([Quantity]) - WINDOW_AVG(SUM([Quantity]))\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p>Create another named <code>All Years Avg Difference</code> with <b>the same formula</b>. The difference between them comes in step 5.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>\n<p>Drag <b class=\"pill dim\">Order Date</b> to <b class=\"shelf\">Columns</b>. Click the <b>+</b> on the pill to add quarters.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>\n<p>Drag <b class=\"pill mea\">This Year Avg Difference</b>, <b class=\"pill mea\">All Years Avg Difference</b> and <b class=\"pill mea\">Quantity</b> to <b class=\"shelf\">Rows</b>. Set the mark type to <b>Bar</b> and turn on labels.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>\n<p>Tell each one what to average over. Right-click the pill and choose <b>Compute Using</b>:</p>\n<ul>\n<li><b class=\"pill mea\">This Year Avg Difference</b>: <b>Pane (across)</b></li>\n<li><b class=\"pill mea\">All Years Avg Difference</b>: <b>Table (across)</b></li>\n</ul>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>\n<p>Name the sheet <code>Quarterly Sales Average</code> and save.</p>\n</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/08.png\" alt=\"Three rows of quarterly bars comparing the two differences\" loading=\"lazy\"></button><figcaption>Three rows of quarterly bars comparing the two differences</figcaption></figure>\n",
   "count": 6,
   "questions": [
    {
     "q": "<p>In the first year, how far was Q4 above its own year's average? And above the all-years average?</p>\n",
     "hint": "",
     "new": {
      "a": "1,045 above its own year's average, and 582 above the all-years average.",
      "nums": [
       1045,
       582
      ]
     },
     "old": {
      "a": "976 above its own year's average, and 504 above the all-years average.",
      "nums": [
       976,
       504
      ]
     }
    },
    {
     "q": "<p>Which quarter is furthest above its own year's average?</p>\n",
     "hint": "",
     "new": {
      "a": "Q4 2026, at 1,644 above.",
      "has": [
       [
        "q ?4",
        "4q",
        "4th",
        "fourth",
        "quarter (4|four)",
        "4 quarter",
        "last quarter",
        "oct"
       ],
       "2026"
      ]
     },
     "old": {
      "a": "Q4 2017, at 1,577 above.",
      "has": [
       [
        "q ?4",
        "4q",
        "4th",
        "fourth",
        "quarter (4|four)",
        "4 quarter",
        "last quarter",
        "oct"
       ],
       "2017"
      ]
     }
    },
    {
     "q": "<p>Before you look: if sales grow every year, which comparison makes a late Q4 look better?</p>\n",
     "hint": "",
     "all": {
      "a": "The all-years average. When sales grow, the early years pull that average down, so late quarters look better against it.",
      "has": [
       [
        "all\\b",
        "overall",
        "second",
        "total",
        "table",
        "whole",
        "entire",
        "(of|across|with) every",
        "four years"
       ]
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li>A <b>table calculation</b> works on the numbers already in the chart. A <b>pane</b> is one box in the grid, which here is one year.</li>\n<li><b>The formula alone doesn't decide the result.</b> <code>WINDOW_AVG(x)</code> and <code>WINDOW_AVG(x, FIRST(), LAST())</code> mean the same thing. If both rows of your chart are identical, check <b>Compute Using</b>.</li>\n<li><b>Try this:</b> drag <b class=\"pill dim\">Category</b> to <b class=\"shelf\">Color</b>. Each category is now compared with its own average, so the labels change.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 8: Table calculations Goal: compare each quarter with two averages: its own year's, and all years'. Use: superstore-starter.twbx The situation An analyst is asked whether a quarter was good. That depends on what you compare it with, so they want both comparisons side by side. Build it Create a calculated field named This Year Avg Difference : SUM([Quantity]) - WINDOW_AVG(SUM([Quantity])) Create another named All Years Avg Difference with the same formula . The difference between them comes in step 5. Drag Order Date to Columns . Click the + on the pill to add quarters. Drag This Year Avg Difference , All Years Avg Difference and Quantity to Rows . Set the mark type to Bar and turn on labels. Tell each one what to average over. Right-click the pill and choose Compute Using : This Year Avg Difference : Pane (across) All Years Avg Difference : Table (across) Name the sheet Quarterly Sales Average and save. Questions In the first year, how far was Q4 above its own year's average? And above the all-years average? Which quarter is furthest above its own year's average? Before you look: if sales grow every year, which comparison makes a late Q4 look better? Good to know A table calculation works on the numbers already in the chart. A pane is one box in the grid, which here is one year. The formula alone doesn't decide the result. WINDOW_AVG(x) and WINDOW_AVG(x, FIRST(), LAST()) mean the same thing. If both rows of your chart are identical, check Compute Using . Try this: drag Category to Color . Each category is now compared with its own average, so the labels change."
  },
  {
   "n": 9,
   "title": "Scatter plots and motion",
   "practise": "Scatter plots, the Pages shelf",
   "goal": "<p>See every product's sales and profit at once, then play it through time.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A product manager suspects a few products bring in a lot of sales but lose money. They want to spot them, and to see if it happens every year.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Drag <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Columns</b> and <b class=\"pill mea\">Profit</b> to <b class=\"shelf\">Rows</b>. You get a single dot.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Drag <b class=\"pill dim\">Product Name</b> to <b class=\"shelf\">Detail</b>. If Tableau warns about the number of items, choose <b>Add all members</b>. Now there's one dot for each product.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Drag <b class=\"pill dim\">Category</b> to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Drag <b class=\"pill dim\">Region</b> to <b class=\"shelf\">Rows</b>, to the left of Profit.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Drag <b class=\"pill dim\">Order Date</b> to <b class=\"shelf\">Pages</b>. A small player appears.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Press play to step through the years.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Name the sheet <code>Product Analysis</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/09.png\" alt=\"Scatter plot of sales and profit by region for one year\" loading=\"lazy\"></button><figcaption>Scatter plot of sales and profit by region for one year</figcaption></figure>\n<p><b>For a smoother animation:</b> right-click the pill on Pages and choose the <b>Month</b> option that includes the year, such as &quot;May 2015&quot;.</p>\n",
   "count": 7,
   "questions": [
    {
     "q": "<p>In the West region, which states or provinces have sold only one product?</p>\n",
     "hint": "<p>make a new sheet. Drag Region to <b class=\"shelf\">Filters</b> and tick only West. Put State/Province on Rows. Hold down the <b>right</b> mouse button, drag Product Name to Columns and choose <b>CNTD(Product Name)</b>, the distinct count. Then click <b class=\"shelf\">Label</b> and tick <b>Show mark labels</b>: a bar of 1 is too short to see.</p>\n",
     "new": {
      "a": "Wyoming and Saskatchewan.",
      "has": [
       [
        "wyoming",
        "wy\\b"
       ],
       [
        "saskatchewan",
        "sk\\b"
       ]
      ]
     },
     "old": {
      "a": "Wyoming.",
      "has": [
       [
        "wyoming",
        "wy\\b"
       ]
      ]
     }
    },
    {
     "q": "<p>In the East region, in the last year of your data, which product had the highest sales? Which had the highest profit?</p>\n",
     "hint": "",
     "all": {
      "a": "The same product for both: Canon imageCLASS 2200 Advanced Copier, with sales of $21,700 and a profit of $8,960. In other years the two can be different products.",
      "has": [
       [
        "canon",
        "imageclass"
       ]
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li>Dots below the zero line lost money. A dot far to the right <em>and</em> below zero sells well at a loss.</li>\n<li>The top product by sales isn't always the top product by profit. Answer the two separately.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 9: Scatter plots and motion Goal: see every product's sales and profit at once, then play it through time. Use: superstore-starter.twbx The situation A product manager suspects a few products bring in a lot of sales but lose money. They want to spot them, and to see if it happens every year. Build it Drag Sales to Columns and Profit to Rows . You get a single dot. Drag Product Name to Detail . If Tableau warns about the number of items, choose Add all members . Now there's one dot for each product. Drag Category to Color . Drag Region to Rows , to the left of Profit. Drag Order Date to Pages . A small player appears. Press play to step through the years. Name the sheet Product Analysis and save. For a smoother animation: right-click the pill on Pages and choose the Month option that includes the year, such as \"May 2015\". Questions In the West region, which states or provinces have sold only one product? In the East region, in the last year of your data, which product had the highest sales? Which had the highest profit? Hint for question 1: make a new sheet. Drag Region to Filters and tick only West. Put State/Province on Rows. Hold down the right mouse button, drag Product Name to Columns and choose CNTD(Product Name) , the distinct count. Then click Label and tick Show mark labels : a bar of 1 is too short to see. Good to know Dots below the zero line lost money. A dot far to the right and below zero sells well at a loss. The top product by sales isn't always the top product by profit. Answer the two separately."
  },
  {
   "n": 10,
   "title": "Histograms",
   "practise": "FIXED calculations, INDEX, Gantt bars",
   "goal": "<p>Show how many customers placed 1 order, 2 orders, 3 orders and so on, with the most profitable at the top of each column.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A loyalty team wants to know how often a typical customer comes back, and whether frequent buyers are also the profitable ones.</p>\n",
   "before": [],
   "steps": "<p><b>Two calculated fields</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p><code>Count Distinct Orders</code></p>\n<div class=\"code\"><pre><code>{ FIXED [Customer Name] : COUNTD([Order ID]) }\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p><code>Index</code></p>\n<div class=\"code\"><pre><code>INDEX()\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n</ol>\n<p><b>Build the view</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Drag <b class=\"pill dim\">Count Distinct Orders</b> to <b class=\"shelf\">Columns</b>. Right-click the pill and choose <b>Dimension</b>, then right-click again and choose <b>Discrete</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Drag <b class=\"pill mea\">Index</b> to <b class=\"shelf\">Rows</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Drag <b class=\"pill dim\">Customer Name</b> to <b class=\"shelf\">Detail</b>. Choose <b>Add all members</b> if asked.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Right-click the <b class=\"pill mea\">Index</b> pill and choose <b>Edit Table Calculation…</b>\n<ul>\n<li>Choose <b>Specific Dimensions</b> and tick <b>only Customer Name</b>.</li>\n<li>Under <b>Sort order</b>, choose <b>Custom</b>, then <b class=\"pill mea\">Profit</b>, <b>Sum</b>, <b>Ascending</b>.</li>\n<li>Close the window.</li>\n</ul>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Set the mark type to <b>Gantt Bar</b>. Until you do this, the columns look far too tall. That's normal.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Drag <b class=\"pill mea\">Profit</b> to <b class=\"shelf\">Color</b>. Click <b class=\"menu\">Color <i aria-label=\"then\">›</i> Edit Colors…</b> and choose <b>Orange-Blue Diverging</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Name the sheet <code>Profit ranked by Customer Orders</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/10.png\" alt=\"Histogram of customers by number of orders, coloured by profit\" loading=\"lazy\"></button><figcaption>Histogram of customers by number of orders, coloured by profit</figcaption></figure>\n<p>Each thin line is one customer. The height of a column is the number of customers.</p>\n",
   "count": 9,
   "questions": [
    {
     "q": "<p>How many customer names have exactly 4 orders?</p>\n",
     "hint": "<p>hover over the top line of column 4 and read its Index.</p>\n",
     "new": {
      "a": "93.",
      "num": 93,
      "tol": 0
     },
     "old": {
      "a": "96.",
      "num": 96,
      "tol": 0
     }
    },
    {
     "q": "<p>Who is the most profitable customer, how much profit did they bring, and how many orders did they place?</p>\n",
     "hint": "",
     "all": {
      "a": "Tamara Chand, with a profit of $8,981 from 5 orders.",
      "has": [
       [
        "tamara",
        "t\\.? chand"
       ]
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li>The columns count <b>customers</b>, not orders. 53 customers with 3 orders each is 159 orders.</li>\n<li><code>FIXED</code> gives each customer one number that stays the same whatever else is in the chart.</li>\n<li><b>A name isn't always one person.</b> In the current file, five customer IDs share the name Harry Olson, so this chart treats them as one customer. When you count real people, use an ID.</li>\n<li><code>INDEX()</code> just numbers the rows 1, 2, 3. The sort in step 6 is what makes it a ranking.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 10: Histograms Goal: show how many customers placed 1 order, 2 orders, 3 orders and so on, with the most profitable at the top of each column. Use: superstore-starter.twbx The situation A loyalty team wants to know how often a typical customer comes back, and whether frequent buyers are also the profitable ones. Build it Two calculated fields Count Distinct Orders { FIXED [Customer Name] : COUNTD([Order ID]) } Index INDEX() Build the view Drag Count Distinct Orders to Columns . Right-click the pill and choose Dimension , then right-click again and choose Discrete . Drag Index to Rows . Drag Customer Name to Detail . Choose Add all members if asked. Right-click the Index pill and choose Edit Table Calculation… Choose Specific Dimensions and tick only Customer Name . Under Sort order , choose Custom , then Profit , Sum , Ascending . Close the window. Set the mark type to Gantt Bar . Until you do this, the columns look far too tall. That's normal. Drag Profit to Color . Click Color > Edit Colors… and choose Orange-Blue Diverging . Name the sheet Profit ranked by Customer Orders and save. Each thin line is one customer. The height of a column is the number of customers. Questions How many customer names have exactly 4 orders? Who is the most profitable customer, how much profit did they bring, and how many orders did they place? Hint for question 1: hover over the top line of column 4 and read its Index. Good to know The columns count customers , not orders. 53 customers with 3 orders each is 159 orders. FIXED gives each customer one number that stays the same whatever else is in the chart. A name isn't always one person. In the current file, five customer IDs share the name Harry Olson, so this chart treats them as one customer. When you count real people, use an ID. INDEX() just numbers the rows 1, 2, 3. The sort in step 6 is what makes it a ranking."
  },
  {
   "n": 11,
   "title": "Clustering",
   "practise": "Maps, finding natural groups",
   "goal": "<p>Let Tableau sort countries into groups with similar populations and travel spending.</p>",
   "use": "<p><a class=\"file\" href=\"data/world_tourism.csv\" download>world_tourism.csv</a> (a new workbook)</p>",
   "situation": "<p>A travel company wants to advertise in a few new countries. Before choosing, it wants to see which countries resemble each other in urban population, share of older people, and spending on trips abroad.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p>Open Tableau Public. Under <b>Connect</b>, click <b>Text file</b> and choose <code>world_tourism.csv</code>. If Tableau is already open, choose <b class=\"menu\">File <i aria-label=\"then\">›</i> New</b> and click <b>Connect to Data</b> first.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p>Go to Sheet 1 and double-click <b class=\"pill dim\">Country</b>. A map appears. If it doesn't, right-click Country and choose <b class=\"menu\">Geographic Role <i aria-label=\"then\">›</i> Country/Region</b>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>\n<p>Set the mark type to <b>Map</b>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>\n<p>Create a calculated field named <code>Tourism Per Capita</code>:</p>\n<div class=\"code\"><pre><code>SUM([Tourism Outbound (US$)])\n/ SUM(IF NOT ISNULL([Tourism Outbound (US$)]) THEN [Population Total] END)\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n<p>The second line counts population only for years that have a tourism figure, so gaps don't pull the result down.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>\n<p>Drag <b class=\"pill mea\">Population Urban</b>, <b class=\"pill mea\">Population 65+ (% of total)</b> and <b class=\"pill mea\">Tourism Per Capita</b> to <b class=\"shelf\">Detail</b>.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>\n<p>Right-click each of the two green <b>Population</b> pills and choose <b class=\"menu\">Measure <i aria-label=\"then\">›</i> Average</b>. Leave the blue <b class=\"pill dim\">Country</b> pill as it is.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>\n<p>Open the <b>Analytics</b> pane, next to the Data pane, and drag <b>Cluster</b> onto the map, or double-click it. Close the small window that opens.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>\n<p>Right-click the <b class=\"pill dim\">Clusters</b> pill on the Marks card and choose <b>Describe Clusters…</b> to see the averages for each group.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>\n<p>Name the sheet <code>Clustering</code> and save as <code>.twbx</code>.</p>\n</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/11.png\" alt=\"World map coloured by cluster\" loading=\"lazy\"></button><figcaption>World map coloured by cluster</figcaption></figure>\n",
   "count": 9,
   "questions": [
    {
     "q": "<p>What does each cluster have in common? Use <b>Describe Clusters</b> and give each one a short name.</p>\n",
     "hint": "",
     "all": {
      "a": "In our test, Tableau made three clusters plus Not Clustered. A large group has low spending per person and covers most of Africa, Latin America and South Asia. A middle group has older populations and moderate spending, such as the United States, Australia, Japan and much of Europe. A small group, including Norway, spends a great deal per person."
     }
    },
    {
     "q": "<p>Which cluster would you advertise to, and why?</p>\n",
     "hint": "",
     "all": {
      "a": "There's no single right answer. The middle group is a reasonable choice: many people and real spending. The small group could suit a luxury product. What counts is that you support your choice with the averages from Describe Clusters."
     }
    }
   ],
   "note": "<p>There's no single right answer to question 2. A good answer uses numbers from Describe Clusters.</p>\n",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b>&quot;Not Clustered&quot; means missing data.</b> 41 economies, including Canada, China, Spain, Sweden and the United Kingdom, have no tourism figure for these years in the World Bank data.</li>\n<li><b>&quot;2 unknown&quot; in the corner</b> means Tableau couldn't place two names on its map. That's expected with this file.</li>\n<li>Your colours and group numbers may differ from the picture. Compare the members, not the colours.</li>\n<li>Clustering finds groups. It doesn't tell you why they exist or whether they matter.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 11: Clustering Goal: let Tableau sort countries into groups with similar populations and travel spending. Use: data/world_tourism.csv (a new workbook) The situation A travel company wants to advertise in a few new countries. Before choosing, it wants to see which countries resemble each other in urban population, share of older people, and spending on trips abroad. Build it Open Tableau Public. Under Connect , click Text file and choose world_tourism.csv . If Tableau is already open, choose File > New and click Connect to Data first. Go to Sheet 1 and double-click Country . A map appears. If it doesn't, right-click Country and choose Geographic Role > Country/Region . Set the mark type to Map . Create a calculated field named Tourism Per Capita : SUM([Tourism Outbound (US$)]) / SUM(IF NOT ISNULL([Tourism Outbound (US$)]) THEN [Population Total] END) The second line counts population only for years that have a tourism figure, so gaps don't pull the result down. Drag Population Urban , Population 65+ (% of total) and Tourism Per Capita to Detail . Right-click each of the two green Population pills and choose Measure > Average . Leave the blue Country pill as it is. Open the Analytics pane, next to the Data pane, and drag Cluster onto the map, or double-click it. Close the small window that opens. Right-click the Clusters pill on the Marks card and choose Describe Clusters… to see the averages for each group. Name the sheet Clustering and save as .twbx . Questions What does each cluster have in common? Use Describe Clusters and give each one a short name. Which cluster would you advertise to, and why? There's no single right answer to question 2. A good answer uses numbers from Describe Clusters. Good to know \"Not Clustered\" means missing data. 41 economies, including Canada, China, Spain, Sweden and the United Kingdom, have no tourism figure for these years in the World Bank data. \"2 unknown\" in the corner means Tableau couldn't place two names on its map. That's expected with this file. Your colours and group numbers may differ from the picture. Compare the members, not the colours. Clustering finds groups. It doesn't tell you why they exist or whether they matter."
  },
  {
   "n": 12,
   "title": "Trends and forecasts",
   "practise": "Trend models, forecasts, reference lines",
   "goal": "<p>Show monthly sales with a trend line, a forecast and an average line.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A founder is preparing for a yearly meeting and expects three questions. Are we growing? What might next year look like? What's a normal month?</p>\n",
   "before": [],
   "steps": "<p><b>Monthly line</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Drag <b class=\"pill dim\">Order Date</b> to <b class=\"shelf\">Columns</b> and <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Rows</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Right-click the Order Date pill and choose the <b>second Month</b> in the menu, the one with a year in its example. The pill turns green.</div></li>\n</ol>\n<p><b>Trend models</b> (do this before the forecast)</p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Trend Lines <i aria-label=\"then\">›</i> Show Trend Lines</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Trend Lines <i aria-label=\"then\">›</i> Edit All Trend Lines…</b> and pick <b>Exponential</b>. Click <b>OK</b>, hover over the line, and write down the R-Squared and the P-value.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Edit again. Pick <b>Polynomial</b>, set <b>Degree</b> to 3 and click <b>OK</b>. Write down both numbers again.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Edit again. Go back to <b>Linear</b> and make sure <b>Show confidence bands</b> is not ticked.</div></li>\n</ol>\n<p><b>Forecast</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Forecast <i aria-label=\"then\">›</i> Show Forecast</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>If you now see two trend lines, edit the trend lines again and untick <b>Allow a trend line per color</b>.</div></li>\n</ol>\n<p><b>Average line and labels</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Right-click the <b class=\"pill mea\">Sales</b> axis and choose <b>Add Reference Line</b>. Set the scope to <b>Entire Table</b> and the value to <b>SUM(Sales)</b>, <b>Average</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>Set <b class=\"shelf\">Label</b> to <b>Custom</b> and enter <code>&lt;Computation&gt; is $&lt;Value&gt;</code>. The arrow beside the box inserts the two codes.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"10\" aria-label=\"Step 11 done\"><span>11</span></button><div>Click <b class=\"shelf\">Label</b> on the Marks card, tick <b>Show mark labels</b>, and choose <b>Min/Max</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"11\" aria-label=\"Step 12 done\"><span>12</span></button><div>Name the sheet <code>Monthly Sales</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/12.png\" alt=\"Monthly sales with a trend line and a one-year forecast\" loading=\"lazy\"></button><figcaption>Monthly sales with a trend line and a one-year forecast</figcaption></figure>\n<p>This is the chart after step 8.</p>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/12-average.png\" alt=\"The same chart without the forecast, with an average line and labels on the lowest and highest months\" loading=\"lazy\"></button><figcaption>The same chart without the forecast, with an average line and labels on the lowest and highest months</figcaption></figure>\n<p>This one shows the average line and labels from steps 9 to 11. Here the forecast was turned off first, so the average counts real sales only. With the forecast on, yours is higher.</p>\n",
   "count": 12,
   "questions": [
    {
     "q": "<p>What is the R-Squared of the exponential trend?</p>\n",
     "hint": "",
     "new": {
      "a": "0.264.",
      "num": 0.2644,
      "tol": 0.02
     },
     "old": {
      "a": "0.268.",
      "num": 0.2676,
      "tol": 0.02
     }
    },
    {
     "q": "<p>What is the P-value of the polynomial trend with degree 3?</p>\n",
     "hint": "",
     "new": {
      "a": "About 0.0005. Below 0.05, so the trend is unlikely to be chance.",
      "num": 0.00047,
      "tol": 0.15
     },
     "old": {
      "a": "About 0.0006. Below 0.05, so the trend is unlikely to be chance.",
      "num": 0.00057,
      "tol": 0.15
     }
    },
    {
     "q": "<p>Compare the two R-Squared values. Which model fits better, and is it a good fit?</p>\n",
     "hint": "",
     "new": {
      "a": "The polynomial explains more (about 33% against 26%), but neither is a good fit. About two thirds of the month-to-month movement is left unexplained, mostly because sales rise sharply at the end of each year."
     },
     "old": {
      "a": "The polynomial explains more (about 32% against 27%), but neither is a good fit. About two thirds of the month-to-month movement is left unexplained, mostly because sales rise sharply at the end of each year."
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b>R-Squared</b> says how much of the up and down the line explains, from 0 to 1. A <b>P-value</b> below 0.05 suggests the trend isn't just chance. A trend can be real and still be a poor guide to any one month.</li>\n<li>Adding bends to a polynomial never lowers its R-Squared. That doesn't make it better at predicting.</li>\n<li><b>Keep this order.</b> When you turn the forecast on or off, the average line disappears. Switch the forecast back and the line returns. The labels stay.</li>\n<li>While the forecast is showing, the trend line and the average line both include the forecast months. To see them for real sales only, turn the forecast off and add the average line again (steps 9 and 10).</li>\n<li>Tableau may leave out the last month as possibly incomplete, so the forecast can start one month early.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 12: Trends and forecasts Goal: show monthly sales with a trend line, a forecast and an average line. Use: superstore-starter.twbx The situation A founder is preparing for a yearly meeting and expects three questions. Are we growing? What might next year look like? What's a normal month? Build it Monthly line Drag Order Date to Columns and Sales to Rows . Right-click the Order Date pill and choose the second Month in the menu, the one with a year in its example. The pill turns green. Trend models (do this before the forecast) Choose Analysis > Trend Lines > Show Trend Lines . Choose Analysis > Trend Lines > Edit All Trend Lines… and pick Exponential . Click OK , hover over the line, and write down the R-Squared and the P-value. Edit again. Pick Polynomial , set Degree to 3 and click OK . Write down both numbers again. Edit again. Go back to Linear and make sure Show confidence bands is not ticked. Forecast Choose Analysis > Forecast > Show Forecast . If you now see two trend lines, edit the trend lines again and untick Allow a trend line per color . Average line and labels Right-click the Sales axis and choose Add Reference Line . Set the scope to Entire Table and the value to SUM(Sales) , Average . Set Label to Custom and enter <Computation> is $<Value> . The arrow beside the box inserts the two codes. Click Label on the Marks card, tick Show mark labels , and choose Min/Max . Name the sheet Monthly Sales and save. This is the chart after step 8. This one shows the average line and labels from steps 9 to 11. Here the forecast was turned off first, so the average counts real sales only. With the forecast on, yours is higher. Questions What is the R-Squared of the exponential trend? What is the P-value of the polynomial trend with degree 3? Compare the two R-Squared values. Which model fits better, and is it a good fit? Good to know R-Squared says how much of the up and down the line explains, from 0 to 1. A P-value below 0.05 suggests the trend isn't just chance. A trend can be real and still be a poor guide to any one month. Adding bends to a polynomial never lowers its R-Squared. That doesn't make it better at predicting. Keep this order. When you turn the forecast on or off, the average line disappears. Switch the forecast back and the line returns. The labels stay. While the forecast is showing, the trend line and the average line both include the forecast months. To see them for real sales only, turn the forecast off and add the average line again (steps 9 and 10). Tableau may leave out the last month as possibly incomplete, so the forecast can start one month early."
  },
  {
   "n": 13,
   "title": "Pie charts on a map",
   "practise": "Dual-axis maps",
   "goal": "<p>Put a small pie chart on every state and province to show who buys there.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A regional manager wants one map that answers two things: how big is each state, and which kind of customer makes up its sales?</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Double-click <b class=\"pill dim\" data-new=\"Country/Region\" data-old=\"Country\">Country/Region</b>, then <b class=\"pill dim\" data-new=\"State/Province\" data-old=\"State\">State/Province</b>. Set the mark type to <b>Map</b>. (If the map says &quot;unknown&quot; in a corner, Country/Region is missing from <b class=\"shelf\">Detail</b>.)</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Drag <b class=\"pill dim\">Region</b> to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Hold <b>Ctrl</b> (Mac: <b>Command</b>) and drag the <b class=\"pill mea\">Latitude (generated)</b> pill on Rows to the right, so there are two. You get two maps.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>On the Marks card, open the <b>second</b> Latitude section. Set its mark type to <b>Pie</b> and remove <b class=\"pill dim\">Region</b> from it.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Drag <b class=\"pill dim\">Segment</b> to <b class=\"shelf\">Color</b> and <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Size</b> in that same section. Then click <b class=\"menu\">Color <i aria-label=\"then\">›</i> Edit Colors…</b>, choose <b>Seattle Grays</b> from the palette list, click <b>Assign Palette</b> and then <b>OK</b>. Grey slices don't blend into the region colours. The first few palettes in the list use the same blue and orange as the map.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Right-click the <b class=\"pill mea\">Sales</b> pill and choose <b class=\"menu\">Quick Table Calculation <i aria-label=\"then\">›</i> Percent of Total</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Right-click the second Latitude pill on Rows and choose <b>Dual Axis</b>. The pies now sit on the map.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Click <b class=\"shelf\">Size</b> and make the pies larger.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Name the sheet <code>State-wise Segment Analysis</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/13.png\" alt=\"Map of the US and Canada coloured by region with a pie chart on each state\" loading=\"lazy\"></button><figcaption>Map of the US and Canada coloured by region with a pie chart on each state</figcaption></figure>\n<p>The pies in the picture have the default colours and the default size.</p>\n",
   "count": 9,
   "questions": [
    {
     "q": "<p>Which state or province has the biggest share of all sales?</p>\n",
     "hint": "<p>on a new sheet, put State/Province on Rows and Sales on Columns, then use Percent of Total and sort.</p>\n",
     "new": {
      "a": "California, with 19.7% of all sales.",
      "has": [
       [
        "calif",
        "ca\\b"
       ]
      ]
     },
     "old": {
      "a": "California, with 19.9% of all sales.",
      "has": [
       [
        "calif",
        "ca\\b"
       ]
      ]
     }
    },
    {
     "q": "<p>What is the profit ratio for the Corporate segment in New York?</p>\n",
     "hint": "<p>drag Profit Ratio to <b class=\"shelf\">Tooltip</b> in the pie section, then hover over the Corporate slice of New York's pie.</p>\n",
     "all": {
      "a": "21.2%.",
      "num": 21.2
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b>A state needs its country.</b> Tableau can't place &quot;Ontario&quot; or &quot;Texas&quot; on a map until it knows the country.</li>\n<li>People read pies on maps slowly, and small states are hard to compare. Use them for a first look, and a bar chart when the numbers matter.</li>\n<li>Canadian sales are small, so those pies are tiny. To show only the United States, drag <b class=\"pill dim\" data-new=\"Country/Region\" data-old=\"Country\">Country/Region</b> to <b class=\"shelf\">Filters</b>.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 13: Pie charts on a map Goal: put a small pie chart on every state and province to show who buys there. Use: superstore-starter.twbx The situation A regional manager wants one map that answers two things: how big is each state, and which kind of customer makes up its sales? Build it Double-click Country/Region , then State/Province . Set the mark type to Map . (If the map says \"unknown\" in a corner, Country/Region is missing from Detail .) Drag Region to Color . Hold Ctrl (Mac: Command ) and drag the Latitude (generated) pill on Rows to the right, so there are two. You get two maps. On the Marks card, open the second Latitude section. Set its mark type to Pie and remove Region from it. Drag Segment to Color and Sales to Size in that same section. Then click Color > Edit Colors… , choose Seattle Grays from the palette list, click Assign Palette and then OK . Grey slices don't blend into the region colours. The first few palettes in the list use the same blue and orange as the map. Right-click the Sales pill and choose Quick Table Calculation > Percent of Total . Right-click the second Latitude pill on Rows and choose Dual Axis . The pies now sit on the map. Click Size and make the pies larger. Name the sheet State-wise Segment Analysis and save. The pies in the picture have the default colours and the default size. Questions Which state or province has the biggest share of all sales? What is the profit ratio for the Corporate segment in New York? Hint for question 1: on a new sheet, put State/Province on Rows and Sales on Columns, then use Percent of Total and sort. Hint for question 2: drag Profit Ratio to Tooltip in the pie section, then hover over the Corporate slice of New York's pie. Good to know A state needs its country. Tableau can't place \"Ontario\" or \"Texas\" on a map until it knows the country. People read pies on maps slowly, and small states are hard to compare. Use them for a first look, and a bar chart when the numbers matter. Canadian sales are small, so those pies are tiny. To show only the United States, drag Country/Region to Filters ."
  },
  {
   "n": 14,
   "title": "Measure Names and Values",
   "practise": "Highlight tables, separate colour legends",
   "goal": "<p>Show several measures in one coloured table, each with its own colour scale.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A buyer wants sales, profit, profit ratio and quantity for every product line, by year, in one table they can scan quickly.</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Drag <b class=\"pill dim\">Order Date</b> and then <b class=\"pill dim\">Sub-Category</b> to <b class=\"shelf\">Rows</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Drag <b class=\"pill dim\">Measure Names</b> to <b class=\"shelf\">Columns</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Drag <b class=\"pill mea\">Measure Values</b> to <b class=\"shelf\">Text</b>, then drag it again to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Set the mark type to <b>Square</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Right-click <b class=\"pill dim\">Measure Names</b> on Columns and choose <b>Show Filter</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>In the filter, tick only <b class=\"pill mea\">Profit</b>, <b class=\"pill mea\">Profit Ratio</b>, <b class=\"pill mea\">Quantity</b> and <b class=\"pill mea\">Sales</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Right-click <b class=\"pill mea\">Measure Values</b> on Color and choose <b>Use Separate Legends</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Name the sheet <code>Subcategory Analysis</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/14.png\" alt=\"Coloured table of profit, ratio, quantity and sales by product line\" loading=\"lazy\"></button><figcaption>Coloured table of profit, ratio, quantity and sales by product line</figcaption></figure>\n<p>The picture shows the table before step 7, so all four columns share one colour scale. After step 7, each column has its own.</p>\n",
   "count": 8,
   "questions": [
    {
     "q": "<p>What were total sales in the East region in the first year of your data?</p>\n",
     "hint": "<p>drag Region to <b class=\"shelf\">Filters</b>, below the Measure Names pill, and pick one region. If you drop it on top of that pill, it replaces it. For question 1, also choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Totals <i aria-label=\"then\">›</i> Add All Subtotals</b>.</p>\n",
     "new": {
      "a": "$135,440.",
      "num": 135440
     },
     "old": {
      "a": "$128,680.",
      "num": 128680
     }
    },
    {
     "q": "<p>What was the profit ratio for Binders in the Central region in the third year?</p>\n",
     "hint": "<p>drag Region to <b class=\"shelf\">Filters</b>, below the Measure Names pill, and pick one region. If you drop it on top of that pill, it replaces it. For question 1, also choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Totals <i aria-label=\"then\">›</i> Add All Subtotals</b>.</p>\n",
     "new": {
      "a": "20.1%.",
      "num": 20.1
     },
     "old": {
      "a": "20.8%.",
      "num": 20.8
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li><b class=\"pill dim\">Measure Names</b> holds the names of your number fields. <b class=\"pill mea\">Measure Values</b> holds the numbers. They always work as a pair.</li>\n<li>Without separate legends, all the numbers share one scale. Sales are so much larger than ratios that every ratio gets the same colour.</li>\n<li>Don't average ratios. Tableau's subtotal divides total profit by total sales, which is what you want.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 14: Measure Names and Values Goal: show several measures in one coloured table, each with its own colour scale. Use: superstore-starter.twbx The situation A buyer wants sales, profit, profit ratio and quantity for every product line, by year, in one table they can scan quickly. Build it Drag Order Date and then Sub-Category to Rows . Drag Measure Names to Columns . Drag Measure Values to Text , then drag it again to Color . Set the mark type to Square . Right-click Measure Names on Columns and choose Show Filter . In the filter, tick only Profit , Profit Ratio , Quantity and Sales . Right-click Measure Values on Color and choose Use Separate Legends . Name the sheet Subcategory Analysis and save. The picture shows the table before step 7, so all four columns share one colour scale. After step 7, each column has its own. Questions What were total sales in the East region in the first year of your data? What was the profit ratio for Binders in the Central region in the third year? Hint: drag Region to Filters , below the Measure Names pill, and pick one region. If you drop it on top of that pill, it replaces it. For question 1, also choose Analysis > Totals > Add All Subtotals . Good to know Measure Names holds the names of your number fields. Measure Values holds the numbers. They always work as a pair. Without separate legends, all the numbers share one scale. Sales are so much larger than ratios that every ratio gets the same colour. Don't average ratios. Tableau's subtotal divides total profit by total sales, which is what you want."
  },
  {
   "n": 15,
   "title": "Custom dates",
   "practise": "Month/year dates, sorting by another field",
   "goal": "<p>Make a month-by-month table, then sort it by a number that isn't shown in it.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>A sales lead sends a monthly report. This time the question is different: which months were the most <em>profitable</em>, not just the busiest?</p>\n",
   "before": [],
   "steps": "<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>In the Data pane, right-click <b class=\"pill dim\">Order Date</b> and choose <b class=\"menu\">Create <i aria-label=\"then\">›</i> Custom date…</b></div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Set <b class=\"shelf\">Detail</b> to <b>Month / Year</b>, keep <b>Date Part</b>, and click <b>OK</b>. A new field, <b class=\"pill dim\">Order Date (Month / Year)</b>, appears.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Drag the new field to <b class=\"shelf\">Rows</b> and <b class=\"pill dim\">Category</b> to <b class=\"shelf\">Columns</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Drag <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Text</b>, then again to <b class=\"shelf\">Color</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Set the mark type to <b>Square</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Drag <b class=\"pill mea\">Profit Ratio</b> to <b class=\"shelf\">Tooltip</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Name the sheet <code>Sales by Month and Category</code>.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/15.png\" alt=\"Coloured table of monthly sales for three categories\" loading=\"lazy\"></button><figcaption>Coloured table of monthly sales for three categories</figcaption></figure>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Right-click the date pill on Rows and choose <b>Sort…</b> Set <b>Sort By</b> to <b>Field</b>, <b>Descending</b>, with <b class=\"pill mea\">Profit Ratio</b>. The most profitable month moves to the top.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Save.</div></li>\n</ol>\n<p>The picture shows the table before step 8.</p>\n",
   "count": 9,
   "questions": [
    {
     "q": "<p>In August of the first year, which category sold the most?</p>\n",
     "hint": "",
     "new": {
      "a": "Office Supplies, with $12,388.",
      "has": [
       "office"
      ]
     },
     "old": {
      "a": "Office Supplies, with $11,379.",
      "has": [
       "office"
      ]
     }
    },
    {
     "q": "<p>In the second year, which month had the best profit ratio across all categories?</p>\n",
     "hint": "<p>drag Order Date to <b class=\"shelf\">Filters</b> and keep only the second year.</p>\n",
     "new": {
      "a": "March, with 24.8%.",
      "has": [
       "mar(ch)?\\b"
      ]
     },
     "old": {
      "a": "March, with 25.1%.",
      "has": [
       "mar(ch)?\\b"
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<p>A dark row is a busy month. A row near the top after sorting is a profitable one. They're often different months.</p>\n"
    ]
   ],
   "words": "Workshop 15: Custom dates Goal: make a month-by-month table, then sort it by a number that isn't shown in it. Use: superstore-starter.twbx The situation A sales lead sends a monthly report. This time the question is different: which months were the most profitable , not just the busiest? Build it In the Data pane, right-click Order Date and choose Create > Custom date… Set Detail to Month / Year , keep Date Part , and click OK . A new field, Order Date (Month / Year) , appears. Drag the new field to Rows and Category to Columns . Drag Sales to Text , then again to Color . Set the mark type to Square . Drag Profit Ratio to Tooltip . Name the sheet Sales by Month and Category . Right-click the date pill on Rows and choose Sort… Set Sort By to Field , Descending , with Profit Ratio . The most profitable month moves to the top. Save. The picture shows the table before step 8. Questions In August of the first year, which category sold the most? In the second year, which month had the best profit ratio across all categories? Hint for question 2: drag Order Date to Filters and keep only the second year. Good to know A dark row is a busy month. A row near the top after sorting is a profitable one. They're often different months."
  },
  {
   "n": 16,
   "title": "Parameters",
   "practise": "Letting the reader choose what to see",
   "goal": "<p>Build one chart that can show nine different views, chosen by the reader.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>Three managers keep asking for the same chart with a small change: by product, by region, by customer; sales, profit, ratio. One chart with two menus can serve them all.</p>\n",
   "before": [],
   "steps": "<p><b>First menu</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p>At the top of the Data pane, open the small arrow menu and choose <b>Create Parameter…</b></p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p>Name it <code>Select a Dimension</code>. Set the data type to <b>Integer</b> and allowable values to <b>List</b>. Click <b>Click to add</b>, type <code>1</code> and press <b>Enter</b>, then enter <code>2</code> and <code>3</code> the same way. <b>Display As</b> first repeats the numbers: double-click each one, delete the number and type the name. You should get:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Value</th>\n<th>Display As</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Sub-Category</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Region</td>\n</tr>\n<tr>\n<td>3</td>\n<td>Customer Name</td>\n</tr>\n</tbody>\n</table></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>\n<p>Create a calculated field named <code>Dimension</code>:</p>\n<div class=\"code\"><pre><code>CASE [Select a Dimension]\nWHEN 1 THEN [Sub-Category]\nWHEN 2 THEN [Region]\nELSE [Customer Name]\nEND\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n</ol>\n<p><b>Second menu</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>\n<p>Create another Integer list parameter named <code>Select a Measure</code>:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Value</th>\n<th>Display As</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>Sales</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Profit</td>\n</tr>\n<tr>\n<td>3</td>\n<td>Profit Ratio</td>\n</tr>\n</tbody>\n</table></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>\n<p>Create a calculated field named <code>Measure</code>:</p>\n<div class=\"code\"><pre><code>CASE [Select a Measure]\nWHEN 1 THEN SUM([Sales])\nWHEN 2 THEN SUM([Profit])\nELSE [Profit Ratio]\nEND\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n</ol>\n<p><b>Build the view</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Drag <b class=\"pill dim\">Dimension</b> to <b class=\"shelf\">Rows</b> and <b class=\"pill mea\">Measure</b> to <b class=\"shelf\">Columns</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Drag <b class=\"pill mea\">Measure</b> to <b class=\"shelf\">Color</b> and turn on mark labels.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Right-click each parameter in the Data pane and choose <b>Show Parameter</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Try the menus, then sort the bars.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>Name the sheet <code>Dynamic Dimensions and Measures</code> and save.</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/16.png\" alt=\"Bars of profit by sub-category, sorted from lowest\" loading=\"lazy\"></button><figcaption>Bars of profit by sub-category, sorted from lowest</figcaption></figure>\n<p>The picture shows Sub-Category and Profit.</p>\n",
   "count": 10,
   "questions": [
    {
     "q": "<p>Which sub-category has the lowest profit?</p>\n",
     "hint": "",
     "new": {
      "a": "Tables, with a loss of $17,753.",
      "has": [
       "table"
      ]
     },
     "old": {
      "a": "Tables, with a loss of $17,725.",
      "has": [
       "table"
      ]
     }
    },
    {
     "q": "<p>Which customer has the highest sales?</p>\n",
     "hint": "",
     "all": {
      "a": "Sean Miller, with $25,043.",
      "has": [
       "miller"
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li>A parameter does nothing until a calculation, filter or reference line uses it.</li>\n<li><code>Measure</code> can't have one number format that suits both dollars and percentages. Show the current choice in the title instead: double-click the title, click after <code>&lt;Sheet Name&gt;</code>, type a colon and a space, then click <b>Insert</b> and pick <b>Parameters.Select a Measure</b>. The title then changes with the menu.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 16: Parameters Goal: build one chart that can show nine different views, chosen by the reader. Use: superstore-starter.twbx The situation Three managers keep asking for the same chart with a small change: by product, by region, by customer; sales, profit, ratio. One chart with two menus can serve them all. Build it First menu At the top of the Data pane, open the small arrow menu and choose Create Parameter… Name it Select a Dimension . Set the data type to Integer and allowable values to List . Click Click to add , type 1 and press Enter , then enter 2 and 3 the same way. Display As first repeats the numbers: double-click each one, delete the number and type the name. You should get: Value Display As 1 Sub-Category 2 Region 3 Customer Name Create a calculated field named Dimension : CASE [Select a Dimension] WHEN 1 THEN [Sub-Category] WHEN 2 THEN [Region] ELSE [Customer Name] END Second menu Create another Integer list parameter named Select a Measure : Value Display As 1 Sales 2 Profit 3 Profit Ratio Create a calculated field named Measure : CASE [Select a Measure] WHEN 1 THEN SUM([Sales]) WHEN 2 THEN SUM([Profit]) ELSE [Profit Ratio] END Build the view Drag Dimension to Rows and Measure to Columns . Drag Measure to Color and turn on mark labels. Right-click each parameter in the Data pane and choose Show Parameter . Try the menus, then sort the bars. Name the sheet Dynamic Dimensions and Measures and save. The picture shows Sub-Category and Profit. Questions Which sub-category has the lowest profit? Which customer has the highest sales? Good to know A parameter does nothing until a calculation, filter or reference line uses it. Measure can't have one number format that suits both dollars and percentages. Show the current choice in the title instead: double-click the title, click after <Sheet Name> , type a colon and a space, then click Insert and pick Parameters.Select a Measure . The title then changes with the menu."
  },
  {
   "n": 17,
   "title": "Dashboard",
   "practise": "Layout, combination charts, filter actions",
   "goal": "<p>Put three charts on one page, so that clicking one filters the others.</p>",
   "use": "<p><code>superstore-starter.twbx</code></p>",
   "situation": "<p>An executive has five minutes. They want to see which states earn or lose money, click one, and find out which products are behind it.</p>\n",
   "before": [],
   "steps": "<p><b>Sheet 1: the detail</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Drag <b class=\"pill dim\">Region</b> and <b class=\"pill dim\" data-new=\"State/Province\" data-old=\"State\">State/Province</b> to <b class=\"shelf\">Rows</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Drag <b class=\"pill mea\">Sales</b>, <b class=\"pill mea\">Profit</b> and <b class=\"pill mea\">Profit Ratio</b> to <b class=\"shelf\">Columns</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>On the <b>All</b> section of the Marks card, drag <b class=\"pill dim\">Region</b> to <b class=\"shelf\">Color</b> and turn on mark labels.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>Name the sheet <code>Region and State Analysis</code>.</div></li>\n</ol>\n<p><b>Sheet 2: the map</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>On a new sheet, double-click <b class=\"pill dim\" data-new=\"Country/Region\" data-old=\"Country\">Country/Region</b>, then <b class=\"pill dim\" data-new=\"State/Province\" data-old=\"State\">State/Province</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Drag <b class=\"pill mea\">Sales</b> to <b class=\"shelf\">Color</b> and <b class=\"pill mea\">Profit</b> to <b class=\"shelf\">Size</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Name the sheet <code>Profit by State</code>.</div></li>\n</ol>\n<p><b>Sheet 3: the combination chart</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>On a new sheet, drag <b class=\"pill dim\">Sub-Category</b> to <b class=\"shelf\">Columns</b>, then <b class=\"pill mea\">Sales</b> and <b class=\"pill mea\">Profit</b> to <b class=\"shelf\">Rows</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 9 done\"><span>9</span></button><div>Right-click the <b class=\"pill mea\">Profit</b> pill and choose <b>Dual Axis</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 10 done\"><span>10</span></button><div>Right-click the Profit axis on the right and choose <b>Synchronize Axis</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"10\" aria-label=\"Step 11 done\"><span>11</span></button><div>On the Marks card, set <b class=\"pill mea\">Sales</b> to <b>Bar</b> and <b class=\"pill mea\">Profit</b> to <b>Line</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"11\" aria-label=\"Step 12 done\"><span>12</span></button><div>In the <b>All</b> section, drag <b class=\"pill dim\">Category</b> to <b class=\"shelf\">Tooltip</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"12\" aria-label=\"Step 13 done\"><span>13</span></button><div>Name the sheet <code>Sales and Profit by Subcategory</code>.</div></li>\n</ol>\n<p><b>The dashboard</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"13\" aria-label=\"Step 14 done\"><span>14</span></button><div>\n<p>Choose <b class=\"menu\">Dashboard <i aria-label=\"then\">›</i> New Dashboard</b>. On the left, click the box under <b class=\"shelf\">Size</b>, change <b>Range</b> to <b>Automatic</b>, and tick <b>Show dashboard title</b> at the bottom of the left panel. On a small screen, scroll that panel down.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"14\" aria-label=\"Step 15 done\"><span>15</span></button><div>\n<p>Drag the three sheets onto the page: map at top left, combination chart below it, detail on the right. Drop the detail at the far right edge, when the grey area covers the full height. If its labels are cut off or overlap the bars, click the small arrow beside <b>Layout</b> to hide the left panel. Then click an empty spot in the detail chart and drag its left edge a little to the left.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"15\" aria-label=\"Step 16 done\"><span>16</span></button><div>\n<p>Choose <b class=\"menu\">Dashboard <i aria-label=\"then\">›</i> Actions…</b>, then <b class=\"menu\">Add Action <i aria-label=\"then\">›</i> Filter…</b></p>\n<ul>\n<li>Name: <code>Select to Filter</code></li>\n<li>Source sheet: only <b>Region and State Analysis</b></li>\n<li>Run action on: <b>Select</b></li>\n<li>Target sheets: untick <b>Region and State Analysis</b></li>\n<li>Clearing the selection will: <b>Show all values</b></li>\n</ul>\n<p>Click <b>OK</b> in both windows.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"16\" aria-label=\"Step 17 done\"><span>17</span></button><div>\n<p>In the detail chart, click the name of a region, or a state that makes a profit, such as <b>Indiana</b>. The other two charts change. Click it again to clear.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"17\" aria-label=\"Step 18 done\"><span>18</span></button><div>\n<p>Name it <code>Sales and Profit Analysis</code> and <b>save as <code>workshop-17.twbx</code></b>. Workshop 18 uses it.</p>\n</div></li>\n</ol>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/17.png\" alt=\"Dashboard with a map, a combination chart and a detailed bar chart\" loading=\"lazy\"></button><figcaption>Dashboard with a map, a combination chart and a detailed bar chart</figcaption></figure>\n<p>The picture uses a fixed size, shows both measures in one colour, and leaves out the dashboard title. In your chart, sales and profit have different colours.</p>\n<figure><button type=\"button\" class=\"zoom\"><img src=\"images/17-clicked.png\" alt=\"The same dashboard after clicking East, with the map and combination chart showing only that region\" loading=\"lazy\"></button><figcaption>The same dashboard after clicking East, with the map and combination chart showing only that region</figcaption></figure>\n<p>After clicking <b>East</b>, the other two charts show only that region.</p>\n",
   "count": 18,
   "questions": [
    {
     "q": "<p>What is the total profit of the Central region?</p>\n",
     "hint": "<p>on <code>Region and State Analysis</code>, choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Totals <i aria-label=\"then\">›</i> Add All Subtotals</b>.</p>\n",
     "new": {
      "a": "$39,865.",
      "num": 39865,
      "tol": 0.003
     },
     "old": {
      "a": "$39,706.",
      "num": 39706,
      "tol": 0.003
     }
    },
    {
     "q": "<p>In the South region, which sub-category has the lowest sales?</p>\n",
     "hint": "<p>on the dashboard, click the word <b>South</b> in the detail chart.</p>\n",
     "all": {
      "a": "Fasteners, with $503.",
      "has": [
       "fastener"
      ]
     }
    }
   ],
   "note": "",
   "after": [
    [
     "Good to know",
     "<ul>\n<li>Synchronize the axes whenever both use the same unit. Otherwise a small profit can look as tall as large sales.</li>\n<li>On the map, states that lost money get the <em>smallest</em> circles, so big losses are easy to miss. If you click a state with a loss, such as Texas, the map looks almost empty. Try swapping Color and Size.</li>\n<li><b>Automatic</b> size fills any screen. For a published dashboard, a fixed size keeps your layout intact.</li>\n</ul>\n"
    ]
   ],
   "words": "Workshop 17: Dashboard Goal: put three charts on one page, so that clicking one filters the others. Use: superstore-starter.twbx The situation An executive has five minutes. They want to see which states earn or lose money, click one, and find out which products are behind it. Build it Sheet 1: the detail Drag Region and State/Province to Rows . Drag Sales , Profit and Profit Ratio to Columns . On the All section of the Marks card, drag Region to Color and turn on mark labels. Name the sheet Region and State Analysis . Sheet 2: the map On a new sheet, double-click Country/Region , then State/Province . Drag Sales to Color and Profit to Size . Name the sheet Profit by State . Sheet 3: the combination chart On a new sheet, drag Sub-Category to Columns , then Sales and Profit to Rows . Right-click the Profit pill and choose Dual Axis . Right-click the Profit axis on the right and choose Synchronize Axis . On the Marks card, set Sales to Bar and Profit to Line . In the All section, drag Category to Tooltip . Name the sheet Sales and Profit by Subcategory . The dashboard Choose Dashboard > New Dashboard . On the left, click the box under Size , change Range to Automatic , and tick Show dashboard title at the bottom of the left panel. On a small screen, scroll that panel down. Drag the three sheets onto the page: map at top left, combination chart below it, detail on the right. Drop the detail at the far right edge, when the grey area covers the full height. If its labels are cut off or overlap the bars, click the small arrow beside Layout to hide the left panel. Then click an empty spot in the detail chart and drag its left edge a little to the left. Choose Dashboard > Actions… , then Add Action > Filter… Name: Select to Filter Source sheet: only Region and State Analysis Run action on: Select Target sheets: untick Region and State Analysis Clearing the selection will: Show all values Click OK in both windows. In the detail chart, click the name of a region, or a state that makes a profit, such as Indiana . The other two charts change. Click it again to clear. Name it Sales and Profit Analysis and save as workshop-17.twbx . Workshop 18 uses it. The picture uses a fixed size, shows both measures in one colour, and leaves out the dashboard title. In your chart, sales and profit have different colours. After clicking East , the other two charts show only that region. Questions What is the total profit of the Central region? In the South region, which sub-category has the lowest sales? Hint for question 1: on Region and State Analysis , choose Analysis > Totals > Add All Subtotals . Hint for question 2: on the dashboard, click the word South in the detail chart. Good to know Synchronize the axes whenever both use the same unit. Otherwise a small profit can look as tall as large sales. On the map, states that lost money get the smallest circles, so big losses are easy to miss. If you click a state with a loss, such as Texas, the map looks almost empty. Try swapping Color and Size. Automatic size fills any screen. For a published dashboard, a fixed size keeps your layout intact."
  },
  {
   "n": 18,
   "title": "Sharing your work",
   "practise": "What Tableau Public can and can't export",
   "goal": "<p>Get your work to people who don't use Tableau.</p>",
   "use": "<p><code>workshop-17.twbx</code>, the file you saved in <a href=\"#/17\">Workshop 17</a></p>",
   "situation": "<p>A community group wants your dashboard, the numbers behind one chart, and a picture for their slides. They don't have Tableau.</p>\n",
   "before": [
    [
     "What works in Tableau Public",
     "<p>Export is where the free app differs most from paid Tableau. If your course tells you to use one of the paid menus, use the last column instead.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>You want</th>\n<th>Paid Tableau</th>\n<th>Tableau Public 2024.2</th>\n<th>Do this instead</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>A picture</td>\n<td>Worksheet &gt; Export &gt; Image</td>\n<td>Greyed out</td>\n<td>Take a screenshot</td>\n</tr>\n<tr>\n<td>A table for Excel</td>\n<td>Worksheet &gt; Copy &gt; Crosstab</td>\n<td>Greyed out</td>\n<td>Export the source to CSV and add up the totals in Excel</td>\n</tr>\n<tr>\n<td>An Access file</td>\n<td>Worksheet &gt; Export &gt; Data</td>\n<td>Greyed out</td>\n<td>Export the source to CSV</td>\n</tr>\n<tr>\n<td>A PDF</td>\n<td>File &gt; Print to PDF</td>\n<td>Not in the menu</td>\n<td>Print your screenshots to PDF</td>\n</tr>\n<tr>\n<td>PowerPoint</td>\n<td>File &gt; Export as PowerPoint</td>\n<td>Not in the menu</td>\n<td>Paste your screenshots into slides</td>\n</tr>\n<tr>\n<td>A file others can open in Tableau</td>\n<td>Export Packaged Workbook</td>\n<td><b>Works</b></td>\n<td></td>\n</tr>\n<tr>\n<td>A web link</td>\n<td>Save to Tableau Public</td>\n<td><b>Works</b>, public to everyone</td>\n<td></td>\n</tr>\n</tbody>\n</table></div>\n"
    ]
   ],
   "steps": "<p><b>1. A picture</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Open the dashboard and click the presentation button on the toolbar to hide the menus. Press <b>Esc</b> to leave.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Take a screenshot: <b>Windows + Shift + S</b> on Windows, <b>Command + Shift + 4</b> on a Mac.</div></li>\n</ol>\n<p><b>2. The numbers</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 3 done\"><span>3</span></button><div>Go to <code>Region and State Analysis</code> and choose <b class=\"menu\">Worksheet <i aria-label=\"then\">›</i> Duplicate as Crosstab</b>. Click the new tab, <code>Region and State Analysis (2)</code>, to see the same data as a table. It stays inside Tableau, so take a screenshot to share it.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 4 done\"><span>4</span></button><div>For the full data, go to the <b>Data Source</b> page and choose <b class=\"menu\">Data <i aria-label=\"then\">›</i> Export Data to CSV <i aria-label=\"then\">›</i> Orders…</b> Save the file, then open it in Excel. It holds every order line, not only the chart's totals.</div></li>\n</ol>\n<p><b>3. The workbook</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 5 done\"><span>5</span></button><div>Click any sheet tab to leave the <b>Data Source</b> page. Then choose <b class=\"menu\">File <i aria-label=\"then\">›</i> Export Packaged Workbook…</b> The <code>.twbx</code> holds the charts and the data. Anyone with Tableau Public can open it.</div></li>\n</ol>\n<p><b>4. A web link (optional)</b></p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 6 done\"><span>6</span></button><div>Read the box below first.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 7 done\"><span>7</span></button><div>Choose <b class=\"menu\">File <i aria-label=\"then\">›</i> Save to Tableau Public…</b> and sign in.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 8 done\"><span>8</span></button><div>Name the workbook and click <b>Save</b>. Your viz opens in the browser, with a link you can share.</div></li>\n</ol>\n<blockquote>\n<p><b>Publishing makes everything public.</b> Tableau says that published workbooks and data are <a href=\"https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_tableaupublic.htm\" target=\"_blank\" rel=\"noopener\">not private and can be opened by anyone</a>.</p>\n<ul>\n<li>By default, viewers can download the viz <b>and its underlying data</b>. To stop this, turn off <b>Let others download or make a copy of this viz</b> in the viz's settings.</li>\n<li>Hiding a viz removes it from your profile, but anyone with the link can still see it.</li>\n<li>Hiding a column on your chart doesn't remove it from the data. Delete private columns <em>before</em> you connect.</li>\n</ul>\n<p>Tableau also says that the Public edition is <a href=\"https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm\" target=\"_blank\" rel=\"noopener\">not for commercial use</a>. For paid work or private data, look at Tableau Desktop Free Edition or a paid licence.</p>\n<p>Tableau's <a href=\"https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm\" target=\"_blank\" rel=\"noopener\">FAQ</a> covers these settings.</p>\n</blockquote>\n",
   "count": 8,
   "questions": [
    {
     "q": "<p>The group has no Tableau, and they may see the chart but not the full data. Which of the four options can you use safely?</p>\n",
     "hint": "",
     "all": {
      "a": "Only the picture: a screenshot or a PDF, as long as it shows nothing private. The CSV and the .twbx both contain every order line, and publishing makes the data public."
     }
    },
    {
     "q": "<p>Your Excel file changes next week. Does your published viz change too?</p>\n",
     "hint": "<p>Tableau Public keeps a copy of your data from the moment you publish.</p>\n",
     "all": {
      "a": "No. For Excel and CSV files, Tableau Public doesn't refresh automatically, so you have to publish again. Google Sheets is the exception: it refreshes about once a day.",
      "has": [
       [
        "no\\b",
        "not\\b",
        "never",
        "same",
        "only",
        "(does|wo|is)n'?t"
       ]
      ],
      "not": [
       "yes",
       "(not|n't|dont) know",
       "not sure"
      ]
     }
    }
   ],
   "note": "<p>You've finished. The best next step is to repeat Workshop 17 with data you care about.</p>\n",
   "after": [],
   "words": "Workshop 18: Sharing your work Goal: get your work to people who don't use Tableau. Use: workshop-17.twbx , the file you saved in Workshop 17 The situation A community group wants your dashboard, the numbers behind one chart, and a picture for their slides. They don't have Tableau. What works in Tableau Public Export is where the free app differs most from paid Tableau. If your course tells you to use one of the paid menus, use the last column instead. You want Paid Tableau Tableau Public 2024.2 Do this instead A picture Worksheet > Export > Image Greyed out Take a screenshot A table for Excel Worksheet > Copy > Crosstab Greyed out Export the source to CSV and add up the totals in Excel An Access file Worksheet > Export > Data Greyed out Export the source to CSV A PDF File > Print to PDF Not in the menu Print your screenshots to PDF PowerPoint File > Export as PowerPoint Not in the menu Paste your screenshots into slides A file others can open in Tableau Export Packaged Workbook Works A web link Save to Tableau Public Works , public to everyone Build it 1. A picture Open the dashboard and click the presentation button on the toolbar to hide the menus. Press Esc to leave. Take a screenshot: Windows + Shift + S on Windows, Command + Shift + 4 on a Mac. 2. The numbers Go to Region and State Analysis and choose Worksheet > Duplicate as Crosstab . Click the new tab, Region and State Analysis (2) , to see the same data as a table. It stays inside Tableau, so take a screenshot to share it. For the full data, go to the Data Source page and choose Data > Export Data to CSV > Orders… Save the file, then open it in Excel. It holds every order line, not only the chart's totals. 3. The workbook Click any sheet tab to leave the Data Source page. Then choose File > Export Packaged Workbook… The .twbx holds the charts and the data. Anyone with Tableau Public can open it. 4. A web link (optional) Read the box below first. Choose File > Save to Tableau Public… and sign in. Name the workbook and click Save . Your viz opens in the browser, with a link you can share. Publishing makes everything public. Tableau says that published workbooks and data are not private and can be opened by anyone . By default, viewers can download the viz and its underlying data . To stop this, turn off Let others download or make a copy of this viz in the viz's settings. Hiding a viz removes it from your profile, but anyone with the link can still see it. Hiding a column on your chart doesn't remove it from the data. Delete private columns before you connect. Tableau also says that the Public edition is not for commercial use . For paid work or private data, look at Tableau Desktop Free Edition or a paid licence. Tableau's FAQ covers these settings. Questions The group has no Tableau, and they may see the chart but not the full data. Which of the four options can you use safely? Your Excel file changes next week. Does your published viz change too? Hint for question 2: Tableau Public keeps a copy of your data from the moment you publish. You've finished. The best next step is to repeat Workshop 17 with data you care about."
  }
 ],
 "setup": {
  "title": "Setup",
  "html": "<p>You do this once. It gives you a starter workbook that most of the workshops use.</p>\n<h2 id=\"1-install-tableau-public\">1. Install Tableau Public</h2>\n<p>Go to <a href=\"https://public.tableau.com\" target=\"_blank\" rel=\"noopener\">public.tableau.com</a>, open <b>Create</b> at the top and choose <b>Tableau Desktop Public Edition</b>. That's the free app. Download and install it. You need an account only if you want to publish. Tableau says this edition is <a href=\"https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm\" target=\"_blank\" rel=\"noopener\">not for commercial use</a>, so it's for learning and public projects.</p>\n<p>Use version 2024.2 or later. Tableau has a page about <a href=\"https://www.tableau.com/blog/local-file-save-tableau-desktop-public-edition\" target=\"_blank\" rel=\"noopener\">saving to your own computer</a>.</p>\n<h2 id=\"2-get-the-superstore-file\">2. Get the Superstore file</h2>\n<p>Tableau Public doesn't include the sample data that paid Tableau has, so there's no &quot;Saved Data Sources&quot; list on the start page.</p>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"0\" aria-label=\"Step 1 done\"><span>1</span></button><div>Go to Tableau's <a href=\"https://public.tableau.com/app/learn/sample-data\" target=\"_blank\" rel=\"noopener\">sample data page</a> and download the <b>Superstore</b> file.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"1\" aria-label=\"Step 2 done\"><span>2</span></button><div>Put it in a folder you'll keep, next to the files from this project's <code>data</code> folder.</div></li>\n</ol>\n<p>To get the <code>data</code> folder, open <a href=\"https://github.com/inchliit/tableau-public-playbook\" target=\"_blank\" rel=\"noopener\">the project on GitHub</a> and click <b class=\"menu\">Code <i aria-label=\"then\">›</i> Download ZIP</b>. In the web app, Workshops 3 and 11 also link to the files they use.</p>\n<blockquote>\n<p><b>&quot;Unable to connect to the Excel file. It might be corrupt.&quot;</b> The file may have the wrong ending. An old-style Excel file named <code>.xlsx</code> won't open in Tableau. Rename it to end in <code>.xls</code> and try again. If Windows hides the ending, first open File Explorer and turn on <b class=\"menu\">View <i aria-label=\"then\">›</i> Show <i aria-label=\"then\">›</i> File name extensions</b>.</p>\n</blockquote>\n<h2 id=\"3-make-the-starter-workbook\">3. Make the starter workbook</h2>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"2\" aria-label=\"Step 1 done\"><span>1</span></button><div>\n<p>Open Tableau Public. Under <b>Connect</b>, click <b>Microsoft Excel</b> and choose the Superstore file.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"3\" aria-label=\"Step 2 done\"><span>2</span></button><div>\n<p>Drag <b>Orders</b> from the left onto the empty canvas.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"4\" aria-label=\"Step 3 done\"><span>3</span></button><div>\n<p>Click <b>Sheet 1</b> at the bottom.</p>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"5\" aria-label=\"Step 4 done\"><span>4</span></button><div>\n<p>Choose <b class=\"menu\">Analysis <i aria-label=\"then\">›</i> Create Calculated Field…</b>. Name it <code>Profit Ratio</code>, type this formula, and click <b>OK</b>:</p>\n<div class=\"code\"><pre><code>SUM([Profit]) / SUM([Sales])\n</code></pre><button type=\"button\" class=\"copy\">Copy</button></div>\n</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"6\" aria-label=\"Step 5 done\"><span>5</span></button><div>\n<p>In the Data pane, right-click <b class=\"pill mea\">Profit Ratio</b> and choose <b class=\"menu\">Default Properties <i aria-label=\"then\">›</i> Number Format…</b>. Click <b>Percentage</b>, set <b>Decimal places</b> to 1 and click <b>OK</b>.</p>\n</div></li>\n</ol>\n<p>Paid Tableau's built-in Superstore already has Profit Ratio. The Excel file doesn't, and seven of the workshops need it.</p>\n<h2 id=\"4-save-it-the-safe-way\">4. Save it the safe way</h2>\n<ol class=\"steps\">\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"7\" aria-label=\"Step 1 done\"><span>1</span></button><div>Choose <b class=\"menu\">File <i aria-label=\"then\">›</i> Save As…</b></div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"8\" aria-label=\"Step 2 done\"><span>2</span></button><div>Change <b>Save as type</b> from <code>.twb</code> to <b>Tableau Packaged Workbook (.twbx)</b>.</div></li>\n<li><button type=\"button\" class=\"tick\" role=\"checkbox\" aria-checked=\"false\" data-s=\"9\" aria-label=\"Step 3 done\"><span>3</span></button><div>Name it <code>superstore-starter.twbx</code>.</div></li>\n</ol>\n<p>Why this matters: in our test, a <code>.twb</code> saved from Tableau Public kept its data in Windows' temporary folder. When that folder is cleaned, the workbook no longer opens. A <code>.twbx</code> carries its data inside the file.</p>\n<p><b class=\"menu\">To save again, use File <i aria-label=\"then\">›</i> Save.</b> Don't press <b>Ctrl+S</b>, and don't click the <b>disk button</b> on the toolbar. In Tableau Public both start <b>Save to Tableau Public</b>, which puts your work online for everyone.</p>\n<p>For each workshop, open <code>superstore-starter.twbx</code> and use <b class=\"menu\">File <i aria-label=\"then\">›</i> Save As…</b> to give the workshop its own file.</p>\n<h2 id=\"finding-your-way-around\">Finding your way around</h2>\n<p>If a class or video shows something different, it's often one of these:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Older lessons say</th>\n<th>In the version tested</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>Dimensions and Measures headings</td>\n<td>One list with a thin line: dimensions above, measures below</td>\n</tr>\n<tr>\n<td>Show Quick Filter</td>\n<td>Show Filter</td>\n</tr>\n<tr>\n<td>Show Parameter Control</td>\n<td>Show Parameter</td>\n</tr>\n<tr>\n<td>Edit Relationships (for a blend)</td>\n<td>Data &gt; Edit Blend Relationships…</td>\n</tr>\n<tr>\n<td>Filled Map</td>\n<td>Map, in the mark type list</td>\n</tr>\n<tr>\n<td>Number of Records</td>\n<td>A count named after the table, such as Orders (Count)</td>\n</tr>\n<tr>\n<td>Dropping two tables makes a join</td>\n<td>It makes a relationship. Double-click the table first to make a join (<a href=\"#/2\">Workshop 2</a>)</td>\n</tr>\n</tbody>\n</table></div>\n<p><b>Starting a new workbook:</b> <b class=\"menu\">File <i aria-label=\"then\">›</i> New</b> opens a second window. Click <b>Connect to Data</b> at its top left to choose a file.</p>\n<p><b>Dragging with the right mouse button:</b> some steps ask for this. It opens a small <b>Drop Field</b> window where you choose exactly what to add, such as a count or a month. On a Mac, hold <b>Option</b> while you drag.</p>\n<p>A <b>pill</b> is the coloured capsule you get when you drop a field on a shelf. Blue pills make labels; green pills make an axis.</p>\n<h2 id=\"if-you-have-an-older-superstore-file\">If you have an older Superstore file</h2>\n<p>This playbook follows the file Tableau offers now, with orders from 2023 to 2026 in the United States and Canada. Files from older classes cover 2014 to 2017 and the United States only. They work too, with these older names:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Current file</th>\n<th>Older file</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>State/Province</td>\n<td>State</td>\n</tr>\n<tr>\n<td>Country/Region</td>\n<td>Country</td>\n</tr>\n<tr>\n<td>Regional Manager</td>\n<td>Person</td>\n</tr>\n</tbody>\n</table></div>\n<p>The US sales figures are the same in both; the dates moved by nine years. The web app has answers for either file: choose yours above the questions.</p>\n",
  "count": 10,
  "words": "Setup You do this once. It gives you a starter workbook that most of the workshops use. 1. Install Tableau Public Go to public.tableau.com , open Create at the top and choose Tableau Desktop Public Edition . That's the free app. Download and install it. You need an account only if you want to publish. Tableau says this edition is not for commercial use , so it's for learning and public projects. Use version 2024.2 or later. Tableau has a page about saving to your own computer . 2. Get the Superstore file Tableau Public doesn't include the sample data that paid Tableau has, so there's no \"Saved Data Sources\" list on the start page. Go to Tableau's sample data page and download the Superstore file. Put it in a folder you'll keep, next to the files from this project's data folder. To get the data folder, open the project on GitHub and click Code > Download ZIP . In the web app, Workshops 3 and 11 also link to the files they use. \"Unable to connect to the Excel file. It might be corrupt.\" The file may have the wrong ending. An old-style Excel file named .xlsx won't open in Tableau. Rename it to end in .xls and try again. If Windows hides the ending, first open File Explorer and turn on View > Show > File name extensions . 3. Make the starter workbook Open Tableau Public. Under Connect , click Microsoft Excel and choose the Superstore file. Drag Orders from the left onto the empty canvas. Click Sheet 1 at the bottom. Choose Analysis > Create Calculated Field… . Name it Profit Ratio , type this formula, and click OK : SUM([Profit]) / SUM([Sales]) In the Data pane, right-click Profit Ratio and choose Default Properties > Number Format… . Click Percentage , set Decimal places to 1 and click OK . Paid Tableau's built-in Superstore already has Profit Ratio. The Excel file doesn't, and seven of the workshops need it. 4. Save it the safe way Choose File > Save As… Change Save as type from .twb to Tableau Packaged Workbook (.twbx) . Name it superstore-starter.twbx . Why this matters: in our test, a .twb saved from Tableau Public kept its data in Windows' temporary folder. When that folder is cleaned, the workbook no longer opens. A .twbx carries its data inside the file. To save again, use File > Save. Don't press Ctrl+S , and don't click the disk button on the toolbar. In Tableau Public both start Save to Tableau Public , which puts your work online for everyone. For each workshop, open superstore-starter.twbx and use File > Save As… to give the workshop its own file. Finding your way around If a class or video shows something different, it's often one of these: Older lessons say In the version tested Dimensions and Measures headings One list with a thin line: dimensions above, measures below Show Quick Filter Show Filter Show Parameter Control Show Parameter Edit Relationships (for a blend) Data > Edit Blend Relationships… Filled Map Map, in the mark type list Number of Records A count named after the table, such as Orders (Count) Dropping two tables makes a join It makes a relationship. Double-click the table first to make a join ( Workshop 2 ) Starting a new workbook: File > New opens a second window. Click Connect to Data at its top left to choose a file. Dragging with the right mouse button: some steps ask for this. It opens a small Drop Field window where you choose exactly what to add, such as a count or a month. On a Mac, hold Option while you drag. A pill is the coloured capsule you get when you drop a field on a shelf. Blue pills make labels; green pills make an axis. If you have an older Superstore file This playbook follows the file Tableau offers now, with orders from 2023 to 2026 in the United States and Canada. Files from older classes cover 2014 to 2017 and the United States only. They work too, with these older names: Current file Older file State/Province State Country/Region Country Regional Manager Person The US sales figures are the same in both; the dates moved by nine years. The web app has answers for either file: choose yours above the questions."
 },
 "tested": {
  "title": "What was tested",
  "html": "<p><b>Tested on:</b> Tableau Public 2024.2 (build 20242.24.0613.1930), Windows 11, December 2026.</p>\n<p><b>Superstore files:</b> the one Tableau offered for download on 17 December 2026 (10,194 order lines, 2023 to 2026, United States and Canada), and an older one (9,994 order lines, 2014 to 2017, United States only). The pictures show the current file.</p>\n<h2 id=\"how\">How</h2>\n<ol>\n<li><b>Steps.</b> Every step was followed in the real app by an AI assistant that controlled the mouse and keyboard, starting from the files a learner has. Steps that failed or misled were rewritten. The menus and actions listed below couldn't be reached that way.</li>\n<li><b>Charts.</b> The pictures in this project are captures from the real app. Some of those workbooks were built by hand in the app, and others were written as files and then opened in it.</li>\n<li><b>Numbers.</b> Every answer was calculated separately in Python from the same file, for both editions. All 39 answers for the current file also matched what the walkthrough found.</li>\n</ol>\n<h2 id=\"what-was-not-tested\">What was not tested</h2>\n<ul>\n<li><b>Right-click menus on pills and axes.</b> They didn't open under remote control. Each of those steps was done another way, or its menu name was found in the text stored inside the app. These have not been seen working from that menu: <b>Dual Axis</b> (Workshops 13 and 17), <b>Use Separate Legends</b> (14), <b>Describe Clusters</b> (11), <b>Compute Using</b> (8) and <b>Edit Table Calculation</b> (10).</li>\n<li><b>Hovering and Ctrl-clicking in the Data pane.</b> Tooltips never appeared under remote control, so Workshop 6's tooltip has not been seen.</li>\n<li><b>A person with a mouse.</b> Nobody has yet worked through all 18 workshops by hand. If a step is unclear, <a href=\"https://github.com/inchliit/tableau-public-playbook/issues\" target=\"_blank\" rel=\"noopener\">please tell us</a>.</li>\n<li>Tableau Public newer than 2024.2 (2026.3.2 was the newest on offer), and the Mac app.</li>\n<li>Publishing to a Tableau Public account. Those steps follow Tableau's documentation.</li>\n<li>The steps with the older Superstore file. Only its answers were calculated.</li>\n</ul>\n<h2 id=\"results-by-workshop\">Results by workshop</h2>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>#</th>\n<th>Workshop</th>\n<th>In Tableau Public</th>\n<th>What changed from the classroom version</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td>1</td>\n<td>First view</td>\n<td>Works</td>\n<td>Starts from the Excel file, because there's no saved data source</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Joins</td>\n<td>Join works. <b>Incremental extract isn't possible</b></td>\n<td>Join steps rewritten for the current canvas. The count is added with the right mouse button, because a normal drag puts it in the wrong place. The extract part is now an explanation</td>\n</tr>\n<tr>\n<td>3</td>\n<td>Blending</td>\n<td>Works</td>\n<td><b>Corrected.</b> The original matched a category number to a row counter, so most prices landed on the wrong category. New data files, an average instead of a sum</td>\n</tr>\n<tr>\n<td>4</td>\n<td>Filtering</td>\n<td>Works</td>\n<td>States that the rule is &quot;at least half&quot;, not &quot;more than half&quot;. Explains the warning about many items</td>\n</tr>\n<tr>\n<td>5</td>\n<td>Groups and sets</td>\n<td>Works once Profit Ratio is created</td>\n<td>Adds the missing step to save the file</td>\n</tr>\n<tr>\n<td>6</td>\n<td>Titles and tooltips</td>\n<td>Works. The tooltip itself couldn't be seen</td>\n<td>Opens the right file. The original pointed to one without the chart</td>\n</tr>\n<tr>\n<td>7</td>\n<td>Calculated fields</td>\n<td>Works</td>\n<td><b>Corrected.</b> The set is built on State and counts customers once each. The goal is 20%, to match the brief; the original formula used 30%</td>\n</tr>\n<tr>\n<td>8</td>\n<td>Table calculations</td>\n<td>Works</td>\n<td><b>Corrected.</b> Both original formulas gave the same result. They now use different Compute Using settings</td>\n</tr>\n<tr>\n<td>9</td>\n<td>Scatter and motion</td>\n<td>Works, including the player</td>\n<td>Asks for top sales and top profit separately, because they can be different products</td>\n</tr>\n<tr>\n<td>10</td>\n<td>Histograms</td>\n<td>Works</td>\n<td>Says the columns count customers, not orders. In the current file, five customer IDs share one name</td>\n</tr>\n<tr>\n<td>11</td>\n<td>Clustering</td>\n<td>Works</td>\n<td>New World Bank file, because the built-in one isn't included. The calculation handles missing years</td>\n</tr>\n<tr>\n<td>12</td>\n<td>Trends and forecasts</td>\n<td>Works</td>\n<td>Trend questions are answered before the forecast is turned on, and the average line is added after it, because switching the forecast hides the line</td>\n</tr>\n<tr>\n<td>13</td>\n<td>Pies on a map</td>\n<td>Works. Dual Axis was set in the file, not by menu</td>\n<td>Adds Country/Region first: without it, the map stays empty. Needs Profit Ratio</td>\n</tr>\n<tr>\n<td>14</td>\n<td>Measure Names</td>\n<td>Table works. Separate legends found in the app's text only</td>\n<td>&quot;Number of Records&quot; no longer exists</td>\n</tr>\n<tr>\n<td>15</td>\n<td>Custom dates</td>\n<td>Works, including the sort</td>\n<td>Adds the sorting step, which was mentioned but never explained</td>\n</tr>\n<tr>\n<td>16</td>\n<td>Parameters</td>\n<td>Works</td>\n<td>Explains how to fill in the list of names</td>\n</tr>\n<tr>\n<td>17</td>\n<td>Dashboard</td>\n<td>Works. Clicking a region filtered the other two charts</td>\n<td>Adds Country/Region to the map, for the same reason as in Workshop 13</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Sharing</td>\n<td><b>Most of the original isn't possible.</b> CSV export and the packaged workbook work</td>\n<td>Rewritten around what the free app can do</td>\n</tr>\n</tbody>\n</table></div>\n<h2 id=\"facts-about-tableau-public-2024-2\">Facts about Tableau Public 2024.2</h2>\n<p>Seen directly in the app:</p>\n<ul>\n<li>The start page connects to Excel, text, JSON, Microsoft Access, PDF, spatial and statistical files. There is no Saved Data Sources list.</li>\n<li>There's no Extract Data command and no Live/Extract switch.</li>\n<li><b class=\"menu\">Worksheet <i aria-label=\"then\">›</i> Copy</b> and <b class=\"menu\">Worksheet <i aria-label=\"then\">›</i> Export</b> are greyed out. The File menu has no Print to PDF and no PowerPoint export.</li>\n<li><b>Ctrl+S</b> belongs to <b>Save to Tableau Public</b>. <b class=\"menu\">File <i aria-label=\"then\">›</i> Save</b> has no shortcut.</li>\n<li>Adding a field with more than 1,000 different values to Rows or Columns opens a warning.</li>\n<li>A <code>.twb</code> saved locally pointed to data in Windows' temporary folder. A <code>.twbx</code> had the data inside it.</li>\n<li>An old-format <code>.xls</code> file renamed to <code>.xlsx</code> is refused with &quot;Unable to connect to the Excel file. It might be corrupt.&quot; With its proper name, it opens.</li>\n</ul>\n<h2 id=\"sources\">Sources</h2>\n<ul>\n<li><a href=\"https://help.tableau.com/current/pro/desktop/en-us/desktop_comparison.htm\" target=\"_blank\" rel=\"noopener\">Tableau edition comparison</a></li>\n<li><a href=\"https://help.tableau.com/current/pro/desktop/en-us/publish_workbooks_tableaupublic.htm\" target=\"_blank\" rel=\"noopener\">Saving to Tableau Public</a></li>\n<li><a href=\"https://help.tableau.com/current/pro/desktop/en-us/public_faq.htm\" target=\"_blank\" rel=\"noopener\">Tableau Public FAQ</a></li>\n<li><a href=\"https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm\" target=\"_blank\" rel=\"noopener\">Refreshing extracts</a></li>\n<li><a href=\"https://help.tableau.com/current/pro/desktop/en-us/save_export_data.htm\" target=\"_blank\" rel=\"noopener\">Exporting data</a></li>\n<li><a href=\"https://www.tableau.com/blog/local-file-save-tableau-desktop-public-edition\" target=\"_blank\" rel=\"noopener\">Saving files locally</a></li>\n</ul>\n",
  "count": 0,
  "words": "What was tested Tested on: Tableau Public 2024.2 (build 20242.24.0613.1930), Windows 11, December 2026. Superstore files: the one Tableau offered for download on 17 December 2026 (10,194 order lines, 2023 to 2026, United States and Canada), and an older one (9,994 order lines, 2014 to 2017, United States only). The pictures show the current file. How Steps. Every step was followed in the real app by an AI assistant that controlled the mouse and keyboard, starting from the files a learner has. Steps that failed or misled were rewritten. The menus and actions listed below couldn't be reached that way. Charts. The pictures in this project are captures from the real app. Some of those workbooks were built by hand in the app, and others were written as files and then opened in it. Numbers. Every answer was calculated separately in Python from the same file, for both editions. All 39 answers for the current file also matched what the walkthrough found. What was not tested Right-click menus on pills and axes. They didn't open under remote control. Each of those steps was done another way, or its menu name was found in the text stored inside the app. These have not been seen working from that menu: Dual Axis (Workshops 13 and 17), Use Separate Legends (14), Describe Clusters (11), Compute Using (8) and Edit Table Calculation (10). Hovering and Ctrl-clicking in the Data pane. Tooltips never appeared under remote control, so Workshop 6's tooltip has not been seen. A person with a mouse. Nobody has yet worked through all 18 workshops by hand. If a step is unclear, please tell us . Tableau Public newer than 2024.2 (2026.3.2 was the newest on offer), and the Mac app. Publishing to a Tableau Public account. Those steps follow Tableau's documentation. The steps with the older Superstore file. Only its answers were calculated. Results by workshop # Workshop In Tableau Public What changed from the classroom version 1 First view Works Starts from the Excel file, because there's no saved data source 2 Joins Join works. Incremental extract isn't possible Join steps rewritten for the current canvas. The count is added with the right mouse button, because a normal drag puts it in the wrong place. The extract part is now an explanation 3 Blending Works Corrected. The original matched a category number to a row counter, so most prices landed on the wrong category. New data files, an average instead of a sum 4 Filtering Works States that the rule is \"at least half\", not \"more than half\". Explains the warning about many items 5 Groups and sets Works once Profit Ratio is created Adds the missing step to save the file 6 Titles and tooltips Works. The tooltip itself couldn't be seen Opens the right file. The original pointed to one without the chart 7 Calculated fields Works Corrected. The set is built on State and counts customers once each. The goal is 20%, to match the brief; the original formula used 30% 8 Table calculations Works Corrected. Both original formulas gave the same result. They now use different Compute Using settings 9 Scatter and motion Works, including the player Asks for top sales and top profit separately, because they can be different products 10 Histograms Works Says the columns count customers, not orders. In the current file, five customer IDs share one name 11 Clustering Works New World Bank file, because the built-in one isn't included. The calculation handles missing years 12 Trends and forecasts Works Trend questions are answered before the forecast is turned on, and the average line is added after it, because switching the forecast hides the line 13 Pies on a map Works. Dual Axis was set in the file, not by menu Adds Country/Region first: without it, the map stays empty. Needs Profit Ratio 14 Measure Names Table works. Separate legends found in the app's text only \"Number of Records\" no longer exists 15 Custom dates Works, including the sort Adds the sorting step, which was mentioned but never explained 16 Parameters Works Explains how to fill in the list of names 17 Dashboard Works. Clicking a region filtered the other two charts Adds Country/Region to the map, for the same reason as in Workshop 13 18 Sharing Most of the original isn't possible. CSV export and the packaged workbook work Rewritten around what the free app can do Facts about Tableau Public 2024.2 Seen directly in the app: The start page connects to Excel, text, JSON, Microsoft Access, PDF, spatial and statistical files. There is no Saved Data Sources list. There's no Extract Data command and no Live/Extract switch. Worksheet > Copy and Worksheet > Export are greyed out. The File menu has no Print to PDF and no PowerPoint export. Ctrl+S belongs to Save to Tableau Public . File > Save has no shortcut. Adding a field with more than 1,000 different values to Rows or Columns opens a warning. A .twb saved locally pointed to data in Windows' temporary folder. A .twbx had the data inside it. An old-format .xls file renamed to .xlsx is refused with \"Unable to connect to the Excel file. It might be corrupt.\" With its proper name, it opens. Sources Tableau edition comparison Saving to Tableau Public Tableau Public FAQ Refreshing extracts Exporting data Saving files locally"
 }
};
