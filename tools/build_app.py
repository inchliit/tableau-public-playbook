"""Turn the workshop files into the web app's content (app/content.js).

Edit workshops/*.md, SETUP.md, VALIDATION.md or the files in content/, then run:

    pip install -r tools/requirements.txt
    python tools/build_app.py

Don't edit app/content.js by hand.
"""
import html
import json
import re
from pathlib import Path

from markdown_it import MarkdownIt

ROOT = Path(__file__).resolve().parent.parent
REPO = "https://github.com/inchliit/tableau-public-playbook"
MD = MarkdownIt("commonmark").enable("table")

GROUPS = [("Data and basics", 1, 4), ("Refine and calculate", 5, 8),
          ("Explore", 9, 13), ("Tables, controls and dashboards", 14, 18)]

# Bold words in the workshops are drawn the way Tableau draws them.
DIMENSIONS = {
    "Category", "Segment", "Order Date", "State/Province", "Country/Region", "Country", "Regional Manager",
    "Customer Name", "Region", "Sub-Category", "Sub-Category (group)", "Product Name", "Category Name",
    "Product Group", "Dept ID", "Order ID", "Order ID (Returns)", "Measure Names", "Clusters",
    "Order Date (Month / Year)", "Top and Bottom", "Emerging or Developing State", "Count Distinct Orders",
}
MEASURES = {
    "Sales", "Profit", "Profit Ratio", "Quantity", "Vendor Item Price", "Sales Goal", "Index",
    "This Year Avg Difference", "All Years Avg Difference", "Population Urban", "Population 65+ (% of total)",
    "Tourism Per Capita", "Measure Values", "Latitude (generated)",
}
SHELVES = {"Rows", "Columns", "Color", "Size", "Label", "Detail", "Tooltip", "Text", "Filters", "Pages"}
OLD_NAMES = {"State/Province": "State", "Country/Region": "Country", "Regional Manager": "Person"}


def bold(match, page):
    raw = match.group(1)
    text = html.unescape(raw)
    dims, meas = DIMENSIONS, MEASURES
    if page == 16:  # only here are these two the names of fields
        dims, meas = dims | {"Dimension"}, meas | {"Measure"}
    if text in dims | meas:
        old = f' data-new="{raw}" data-old="{OLD_NAMES[text]}"' if text in OLD_NAMES else ""
        return f'<b class="pill {"dim" if text in dims else "mea"}"{old}>{raw}</b>'
    if text in SHELVES:
        return f'<b class="shelf">{raw}</b>'
    if " > " in text:
        return '<b class="menu">' + ' <i aria-label="then">›</i> '.join(html.escape(p) for p in text.split(" > ")) + "</b>"
    return f"<b>{raw}</b>"


def link(match):
    url, text = match.group(1), match.group(2)
    if url.startswith("http"):
        return f'<a href="{url}" target="_blank" rel="noopener">{text}</a>'
    name = url.split("#")[0].split("/")[-1]
    number = re.match(r"(\d\d)-", name)
    if number:
        url = f"#/{int(number.group(1))}"
    elif name in ("SETUP.md", "VALIDATION.md"):
        url = {"SETUP.md": "#/setup", "VALIDATION.md": "#/tested"}[name]
    else:
        return f'<a href="{REPO}/blob/main/{url.lstrip("./")}" target="_blank" rel="noopener">{text}</a>'
    return f'<a href="{url}">{text}</a>'


def render(text, page=0):
    out = MD.render(text)
    out = re.sub(r"<strong>(.*?)</strong>", lambda m: bold(m, page), out, flags=re.S)
    out = re.sub(r'<a href="([^"]+)">(.*?)</a>', link, out, flags=re.S)
    out = re.sub(r"<code>data/([\w.]+\.csv)</code>", r'<a class="file" href="data/\1" download>\1</a>', out)
    out = re.sub(r'<p><img src="(?:\.\./)?([^"]+)" alt="([^"]*)" ?/?></p>',
                 r'<figure><button type="button" class="zoom"><img src="\1" alt="\2" loading="lazy"></button>'
                 r"<figcaption>\2</figcaption></figure>", out)
    out = re.sub(r'<pre><code[^>]*>(.*?)</code></pre>',
                 r'<div class="code"><pre><code>\1</code></pre><button type="button" class="copy">Copy</button></div>', out, flags=re.S)
    return out.replace("<table>", '<div class="scroll"><table>').replace("</table>", "</table></div>")


def number_steps(page_html):
    """Make every item of a top-level numbered list a step that can be ticked."""
    parts, depth, step, number = [], 0, 0, 1
    for token in re.split(r'(<ol[^>]*>|</ol>|<ul>|</ul>|<li>|</li>)', page_html):
        if token.startswith(("<ol", "<ul")):
            depth += 1
            if depth == 1 and token.startswith("<ol"):
                start = re.search(r'start="(\d+)"', token)
                number = int(start.group(1)) if start else 1
                token, mode = '<ol class="steps">', "steps"
            elif depth == 1:
                mode = "plain"
        elif token in ("</ol>", "</ul>"):
            depth -= 1
        elif token == "<li>" and depth == 1 and mode == "steps":
            token = (f'<li><button type="button" class="tick" role="checkbox" aria-checked="false" data-s="{step}" '
                     f'aria-label="Step {number} done"><span>{number}</span></button><div>')
            step, number = step + 1, number + 1
        elif token == "</li>" and depth == 1 and mode == "steps":
            token = "</div></li>"
        parts.append(token)
    return "".join(parts), step


def sections(text):
    head, *rest = re.split(r"^## ", text, flags=re.M)
    return head, [(s.split("\n", 1)[0].strip(), s.split("\n", 1)[1]) for s in rest]


def plain(text):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", MD.render(text)))).strip()


def workshop(path, practise, questions):
    n, text = int(path.name[:2]), path.read_text(encoding="utf-8")
    text = re.sub(r"^\[Send your answers.*$", "", text, flags=re.M)
    head, parts = sections(text)
    parts = dict(parts)
    def grab(label):
        line = re.search(rf"\*\*{label}:\*\* (.+)", head).group(1)
        return render(line[0].upper() + line[1:], n).strip()
    steps, count = number_steps(render(parts.pop("Build it"), n))
    ask, hints = [], {}
    body = parts.pop("Questions")
    for m in re.finditer(r"^\d+\. (.+)$", body, re.M):
        ask.append(render(m.group(1), n))
    for m in re.finditer(r"^\*\*Hint(?: for question (\d))?:\*\* (.+)$", body, re.M):
        hints[int(m.group(1) or 0)] = render(m.group(2), n)
    extra = re.sub(r"^\d+\. .+$|^\*\*Hint.+$", "", body, flags=re.M).strip()
    if len(ask) != len(questions):
        raise SystemExit(f"{path.name}: {len(ask)} questions, but {len(questions)} answers in questions.json")
    return {
        "n": n, "title": re.search(r"^# Workshop \d+: (.+)$", head, re.M).group(1), "practise": practise,
        "goal": grab("Goal"), "use": grab("Use"), "situation": render(parts.pop("The situation"), n),
        "before": [[t, render(b, n)] for t, b in parts.items() if t == "What works in Tableau Public"],
        "steps": steps, "count": count,
        "questions": [{"q": q, "hint": hints.get(i + 1, hints.get(0, "")), **questions[i]} for i, q in enumerate(ask)],
        "note": render(extra, n) if extra else "",
        "after": [[t, render(b, n)] for t, b in parts.items() if t != "What works in Tableau Public"],
        "words": plain(text),
    }


def page(name):
    text = (ROOT / name).read_text(encoding="utf-8")
    text = re.sub(r"^Next: \[.*$", "", text, flags=re.M)
    title, body = re.match(r"# (.+)\n([\s\S]*)", text).groups()
    out, count = number_steps(render(body)) if name == "SETUP.md" else (render(body), 0)
    out = re.sub(r"<h2>(.*?)</h2>", lambda m: f'<h2 id="{re.sub(r"[^a-z0-9]+", "-", m.group(1).lower()).strip("-")}">{m.group(1)}</h2>', out)
    return {"title": title, "html": out, "count": count, "words": plain(text)}


def main():
    questions = json.loads((ROOT / "content" / "questions.json").read_text(encoding="utf-8"))
    settings = json.loads((ROOT / "content" / "settings.json").read_text(encoding="utf-8"))
    practise = dict(re.findall(r"^\| (\d+) \| \[[^\]]+\]\([^)]+\) \| (.+) \|$", (ROOT / "README.md").read_text(encoding="utf-8"), re.M))
    shops = [workshop(p, practise[str(int(p.name[:2]))], questions[str(int(p.name[:2]))]) for p in sorted((ROOT / "workshops").glob("*.md"))]
    data = {"repo": REPO, "submitTo": settings.get("submit_to", ""), "groups": GROUPS, "workshops": shops, "setup": page("SETUP.md"), "tested": page("VALIDATION.md")}
    (ROOT / "app" / "content.js").write_text(
        "// Written by tools/build_app.py. Don't edit by hand. Text: CC BY 4.0, see ../LICENSE.\nwindow.PLAYBOOK = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8", newline="\n")
    print(f"{len(shops)} workshops, {sum(s['count'] for s in shops)} steps, {sum(len(s['questions']) for s in shops)} questions")


if __name__ == "__main__":
    main()
