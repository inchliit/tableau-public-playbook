"""Rebuild the practice files in data/.

  product_catalog.csv  made up for this playbook (fixed random seed)
  vendor_prices.csv    made up for this playbook (fixed random seed)
  world_tourism.csv    World Bank, World Development Indicators, CC BY 4.0

Usage:  python tools/build_data.py            (made-up files only, no internet)
        python tools/build_data.py --world    (also fetch the World Bank file)

Needs only the Python standard library.
"""
import csv, json, random, sys, time, urllib.request
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data"

# category id, category name, department id, lowest and highest item price
CATEGORIES = [
    (1, "Laptops", 1, 420, 1450), (2, "Tablets", 1, 180, 620), (3, "Cameras", 1, 260, 980),
    (4, "Phones", 1, 150, 890), (5, "Headphones", 1, 25, 310), (6, "Coffee & Tea", 2, 4, 28),
    (7, "Snacks", 2, 2, 12), (8, "Fresh Produce", 2, 1, 9), (9, "Menswear", 3, 15, 120),
    (10, "Womenswear", 3, 15, 140), (11, "Footwear", 3, 30, 180),
]
DEPARTMENTS = {1: "Electronics", 2: "Grocery", 3: "Clothing"}
VENDORS = ["Vendor A", "Vendor B", "Vendor C", "Vendor D"]

INDICATORS = {
    "Population Total": "SP.POP.TOTL",
    "Population Urban": "SP.URB.TOTL",
    "Population 65+ (% of total)": "SP.POP.65UP.TO.ZS",
    "Tourism Outbound (US$)": "ST.INT.XPND.CD",
}
YEARS = range(2015, 2020)  # last five full years before the 2020 travel shutdowns


def write(name, header, rows):
    with open(DATA / name, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)
    print(f"{name}: {len(rows)} rows")


def made_up():
    rng = random.Random(18)
    write("product_catalog.csv", ["Category ID", "Category Name", "Department ID", "Department Name"],
          [(i, n, d, DEPARTMENTS[d]) for i, n, d, _, _ in CATEGORIES])
    rows = []
    for _, name, dept, lo, hi in CATEGORIES:
        for item in range(1, 7):
            base = rng.uniform(lo, hi)
            for vendor in VENDORS:
                rows.append((name, dept, f"{name} item {item}", vendor, round(base * rng.uniform(0.94, 1.06), 2)))
    # The category column is named differently on purpose: Workshop 3 maps it by hand.
    write("vendor_prices.csv", ["Product Group", "Dept ID", "Item", "Vendor", "Vendor Item Price"], rows)


def get(url):
    for attempt in range(6):
        try:
            with urllib.request.urlopen(url, timeout=90) as r:
                return json.load(r)
        except Exception as err:
            print("retrying:", err)
            time.sleep(3 * (attempt + 1))
    raise SystemExit(f"Could not read {url}")


def world():
    api = "https://api.worldbank.org/v2/"
    real = {c["id"]: c["name"].strip() for c in get(api + "country?format=json&per_page=400")[1] if c["region"]["id"] != "NA"}
    table = {}
    for column, code in INDICATORS.items():
        url = f"{api}country/all/indicator/{code}?format=json&per_page=20000&date={YEARS[0]}:{YEARS[-1]}"
        for x in get(url)[1]:
            if x["countryiso3code"] in real:
                table.setdefault((x["countryiso3code"], int(x["date"])), {})[column] = x["value"]
    rows = [[real[c], c, y] + [table[c, y].get(k) for k in INDICATORS] for c, y in sorted(table, key=lambda k: (real[k[0]], k[1]))]
    write("world_tourism.csv", ["Country", "Country Code", "Year", *INDICATORS], rows)


if __name__ == "__main__":
    DATA.mkdir(exist_ok=True)
    made_up()
    if "--world" in sys.argv:
        world()
