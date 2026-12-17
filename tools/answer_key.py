"""Work out the workshop answers for YOUR copy of Superstore.

Tableau republishes Superstore with new dates (and sometimes new column names),
so the app's answers only match the two editions it knows. For teachers and for
updating content/questions.json when a new edition comes out.

Usage:  pip install -r tools/requirements.txt
        python tools/answer_key.py "path/to/Sample - Superstore.xls"
"""
import sys
from pathlib import Path

import numpy as np
import pandas as pd
from scipy import stats

# Names that differ between editions -> the name this playbook uses.
RENAMES = {
    "State/Province": "State", "Country/Region": "Country", "Regional Manager": "Person",
    "Order Id": "Order ID", "Sub Category": "Sub-Category",
}
NEEDED = ["Order ID", "Order Date", "Customer Name", "Segment", "State", "Region",
          "Category", "Sub-Category", "Product Name", "Sales", "Quantity", "Profit"]


def load(path):
    # Old .xls files are sometimes renamed .xlsx by accident, so look at the content.
    with open(path, "rb") as f:
        engine = "openpyxl" if f.read(2) == b"PK" else "xlrd"
    book = pd.read_excel(path, sheet_name=None, engine=engine)
    sheets = {name.strip().lower(): df.rename(columns=lambda c: str(c).strip()).rename(columns=RENAMES)
              for name, df in book.items()}
    if "orders" not in sheets or "returns" not in sheets:
        sys.exit(f"Expected sheets called Orders and Returns, found: {', '.join(book)}")
    missing = [c for c in NEEDED if c not in sheets["orders"].columns]
    if missing:
        sys.exit(f"The Orders sheet has no column called {', '.join(missing)}. Add the new name to RENAMES.")
    return sheets["orders"], sheets["returns"]


def money(x, places=0):
    return f"-${-x:,.{places}f}" if x < 0 else f"${x:,.{places}f}"


def answers(o, returns):
    o = o.copy()
    o["Year"], o["Quarter"] = o["Order Date"].dt.year, o["Order Date"].dt.quarter
    o["Month"] = o["Order Date"].dt.to_period("M")
    years = sorted(o["Year"].unique())
    first, second, third, last = years[0], years[1], years[2], years[-1]
    o["Returned"] = o["Order ID"].where(o["Order ID"].isin(set(returns["Order ID"])))
    ratio = lambda d: d["Profit"].sum() / d["Sales"].sum()
    out = []
    add = lambda n, q, a: out.append((n, q, a))

    seg = o.groupby("Segment")["Sales"].sum()
    add(1, "Segment with the highest sales", f"{seg.idxmax()}, {money(seg.max())}")
    t = o.pivot_table(index=["Category", "Year"], columns="Segment", values="Sales", aggfunc="sum")
    win = t.index[t["Home Office"] > t["Corporate"]]
    add(1, "Where Home Office beat Corporate", "; ".join(f"{c}, {y}" for c, y in win) or "nowhere")

    st = o.groupby("State").agg(p=("Profit", "sum"), r=("Returned", "nunique"), s=("Sales", "sum"),
                                c=("Customer Name", "nunique"))
    add(2, "Least profitable state or province", f"{st.p.idxmin()}, {money(st.p.min())}")
    add(2, "State or province with the most returned orders", f"{st.r.idxmax()}, {st.r.max()} orders")

    cu = o.groupby("Customer Name").agg(n=("Order ID", "nunique"), r=("Returned", "nunique"),
                                        p=("Profit", "sum"), s=("Sales", "sum"))
    keep = cu[cu.r >= cu.n / 2]
    add(4, "Customers on the list (half or more returned)", f"{len(keep)} (strictly more than half: {(cu.r > cu.n / 2).sum()})")
    reg = o[o["Customer Name"].isin(keep.index)].groupby("Region")["Returned"].nunique()
    add(4, "Region with the most returned orders on the list", f"{reg.idxmax()}, {reg.max()} orders")

    o["Group"] = o["Sub-Category"].replace({k: "Paper Products" for k in ("Envelopes", "Labels", "Paper")})
    g = o.groupby("Group")["Sales"].sum().sort_values()
    add(5, "Bottom 2 and top 2 by sales", f"bottom: {g.index[0]}, {g.index[1]}; top: {g.index[-1]}, {g.index[-2]}")
    add(5, "Profit ratio for Supplies", f"{ratio(o[o['Group'] == 'Supplies']):.1%}")

    few = st.index[st.c == st.c.min()]
    add(7, "Fewest customers", f"{', '.join(few)}: {st.c.min()} each" if len(few) > 1 else f"{few[0]}, {st.c.min()}")
    add(7, "States or provinces with at least 100 customers", f"{(st.c >= 100).sum()}")
    add(7, "Sales goal for Texas", money(st.s["Texas"] * 1.2 if st.c["Texas"] >= 100 else st.s["Texas"] / st.c["Texas"] * 100))

    q = o.groupby(["Year", "Quarter"])["Quantity"].sum()
    own = q - q.groupby(level=0).transform("mean")
    add(8, f"Q4 {first} against its own year, then against all years", f"{own[first, 4]:+,.0f}; {q[first, 4] - q.mean():+,.0f}")
    add(8, "Quarter furthest above its own year's average", f"Q{own.idxmax()[1]} {own.idxmax()[0]}, {own.max():+,.0f}")

    west = o[o["Region"] == "West"].groupby("State")["Product Name"].nunique()
    add(9, "West states or provinces with only one product", ", ".join(west.index[west == 1]) or "none")
    e = o[(o["Region"] == "East") & (o["Year"] == last)].groupby("Product Name")[["Sales", "Profit"]].sum()
    add(9, f"East, {last}: top product by sales, then by profit",
        f"{e.Sales.idxmax()}, {money(e.Sales.max())}; {e.Profit.idxmax()}, {money(e.Profit.max())}")

    add(10, "Customer names with exactly 4 orders", f"{(cu.n == 4).sum()}")
    top = cu.p.idxmax()
    add(10, "Most profitable customer", f"{top}, {money(cu.p[top])}, {cu.n[top]} orders")

    m = o.groupby("Month")["Sales"].sum()
    x = np.array([(p.to_timestamp() - pd.Timestamp("1899-12-30")).days for p in m.index], float)
    z = (x - x.mean()) / x.std()

    def fit(y, degree):
        resid = y - np.polyval(np.polyfit(z, y, degree), z)
        r2 = 1 - (resid ** 2).sum() / ((y - y.mean()) ** 2).sum()
        f = (r2 / degree) / ((1 - r2) / (len(y) - degree - 1))
        return r2, stats.f.sf(f, degree, len(y) - degree - 1)
    r2, p = fit(np.log(m.to_numpy()), 1)
    add(12, "Exponential trend: R-squared", f"{r2:.4f} (p = {p:.4f})")
    r2, p = fit(m.to_numpy(), 3)
    add(12, "Polynomial trend, degree 3: p-value", f"{p:.4f} (R-squared {r2:.4f})")
    add(12, "Lowest and highest month", f"{m.idxmin().strftime('%b %Y')}, {money(m.min())}; {m.idxmax().strftime('%b %Y')}, {money(m.max())}")

    share = st.s / st.s.sum()
    add(13, "State or province with the biggest share of sales", f"{share.idxmax()}, {share.max():.1%}")
    add(13, "New York, Corporate: profit ratio", f"{ratio(o[(o['State'] == 'New York') & (o['Segment'] == 'Corporate')]):.1%}")

    add(14, f"East region sales in {first}", money(o[(o["Region"] == "East") & (o["Year"] == first)]["Sales"].sum()))
    b = o[(o["Region"] == "Central") & (o["Year"] == third) & (o["Sub-Category"] == "Binders")]
    add(14, f"Central region, Binders, {third}: profit ratio", f"{ratio(b):.1%}")

    a = o[o["Month"] == pd.Period(f"{first}-08")].groupby("Category")["Sales"].sum()
    add(15, f"August {first}: best-selling category", f"{a.idxmax()}, {money(a.max())}")
    mr = o[o["Year"] == second].groupby("Month")[["Sales", "Profit"]].sum()
    mr = mr.Profit / mr.Sales
    add(15, f"Best month of {second} by profit ratio", f"{mr.idxmax().strftime('%B')}, {mr.max():.1%}")

    sp = o.groupby("Sub-Category")["Profit"].sum()
    add(16, "Sub-Category with the lowest profit", f"{sp.idxmin()}, {money(sp.min())}")
    add(16, "Customer with the highest sales", f"{cu.s.idxmax()}, {money(cu.s.max())}")

    add(17, "Central region: total profit", money(o[o["Region"] == "Central"]["Profit"].sum()))
    so = o[o["Region"] == "South"].groupby("Sub-Category")["Sales"].sum()
    add(17, "South region: lowest-selling sub-category", f"{so.idxmin()}, {money(so.min())}")
    return years, len(o), out


def main():
    if len(sys.argv) != 2 or not Path(sys.argv[1]).is_file():
        sys.exit(__doc__)
    years, rows, out = answers(*load(sys.argv[1]))
    print(f"Edition: {years[0]} to {years[-1]}, {rows:,} order lines\n")
    print("| Workshop | Question | Answer |\n|---|---|---|")
    for n, q, a in out:
        print(f"| {n} | {q} | {a} |")


if __name__ == "__main__":
    main()
