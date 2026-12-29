import csv, io, zipfile, hashlib, sys, xml.etree.ElementTree as ET
from collections import Counter, defaultdict

def digest(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1048576), b""):
            h.update(chunk)
    return h.hexdigest()

def tag(e):
    return e.tag.rsplit("}", 1)[-1]

def field(e, name):
    return next((x.text or "" for x in e.iter() if tag(x) == name), "")

dataset = sys.argv[1]
print("Dataset SHA256", digest(dataset))
with zipfile.ZipFile(dataset) as z:
    def rows(name):
        with z.open(name) as f:
            yield from csv.DictReader(io.TextIOWrapper(f, encoding="utf-8-sig"), delimiter="\t")
    sub = {r["ACCESSION_NUMBER"]: r for r in rows("SUBMISSION.tsv")
           if r["PERIODOFREPORT"] == "30-SEP-2026" and r["SUBMISSIONTYPE"] in ("13F-HR", "13F-HR/A")}
    summaries = {r["ACCESSION_NUMBER"]: r for r in rows("SUMMARYPAGE.tsv") if r["ACCESSION_NUMBER"] in sub}
    counts, totals = Counter(), Counter()
    for r in rows("INFOTABLE.tsv"):
        a = r["ACCESSION_NUMBER"]
        if a in sub:
            counts[a] += 1
            totals[a] += int(r["VALUE"])
    matches = sum(counts[a] == int(summaries[a]["TABLEENTRYTOTAL"])
                  and totals[a] == int(summaries[a]["TABLEVALUETOTAL"]) for a in sub)
    print("Filings", len(sub), "CIKs", len({r["CIK"] for r in sub.values()}),
          "table rows", sum(counts.values()), "matches", matches, "differences", len(sub)-matches)
if len(sys.argv) > 2:
    path = sys.argv[2]
    print("BlackRock ZIP SHA256", digest(path))
    with zipfile.ZipFile(path) as z:
        cover = ET.fromstring(z.read("primary_doc.xml"))
        tables = []
        for name in z.namelist():
            if name.lower().endswith(".xml"):
                with z.open(name) as f:
                    root = next(ET.iterparse(f, events=("start",)))[1]
                    if tag(root) == "informationTable":
                        tables.append(name)
        assert len(tables) == 1
        table = ET.fromstring(z.read(tables[0]))
        values = [int(field(e, "value")) for e in table if tag(e) == "infoTable"]
        print("Rows", len(values), "sum USD", sum(values), "cover rows", field(cover, "tableEntryTotal"),
              "cover USD", field(cover, "tableValueTotal"))
        assert len(values) == int(field(cover, "tableEntryTotal"))
        assert sum(values) == int(field(cover, "tableValueTotal"))
