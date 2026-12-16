#!/usr/bin/env python3
"""Builds data/quran-ar.json and data/quran-en.json. Never edit those two files by hand.

Sources (download fresh, then run:  python3 tools/build_quran_data.py <dir>)
  tanzil-simple.xml  https://tanzil.net/download/  (Simple text, XML, with pause and sajdah marks)
  tanzil-meta.xml    https://tanzil.net/res/text/metadata/quran-data.xml
  english_saheeh_v1.1.2.csv  https://quranenc.com/en/home/d/csv/english_saheeh

Arabic: Tanzil Project, CC BY 3.0, copied verbatim (changing it is not allowed).
English: Saheeh International, as published by the Noor International Center on
QuranEnc.com. Their terms: change, add or remove nothing (footnotes included),
name the publisher and QuranEnc.com, show the version number, keep the file's
information block, and move to new versions when they publish them
(https://quranenc.com/check/english_saheeh/v1.1.2-csv.1).
"""
import csv, json, os, re, sys
import xml.etree.ElementTree as ET

EN_FILE = "english_saheeh_v1.1.2.csv"


def main(src):
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
    os.makedirs(out, exist_ok=True)

    raw = open(os.path.join(src, "tanzil-simple.xml"), encoding="utf-8").read()
    notice = re.search(r"<!--(.*?)-->", raw, re.S).group(1).strip()
    ayahs, basmala = {}, None
    for sura in ET.fromstring(raw.encode("utf-8")):
        for aya in sura:
            ayahs[f"{sura.get('index')}:{aya.get('index')}"] = aya.get("text")
            basmala = basmala or aya.get("bismillah")

    meta = ET.parse(os.path.join(src, "tanzil-meta.xml")).getroot()
    order = [f"{s.get('index')}:{a}" for s in meta.find("suras") for a in range(1, int(s.get("ayas")) + 1)]
    pages = [f"{p.get('sura')}:{p.get('aya')}" for p in meta.find("pages")]
    assert len(order) == 6236 and len(pages) == 604 and set(order) == set(ayahs), "Tanzil data is incomplete"

    with open(os.path.join(src, EN_FILE), encoding="utf-8-sig", newline="") as f:
        rows = list(csv.reader(f))
    head = next(i for i, r in enumerate(rows) if r[:3] == ["id", "sura", "aya"])
    info = rows[0][0]   # the publisher's information block, kept with the text
    version = re.search(r"\(v(\d+\.\d+\.\d+)", info).group(1)
    english, notes = {}, {}
    for r in rows[head + 1:]:
        if not r:
            continue
        key = f"{r[1]}:{r[2]}"
        english[key] = r[3]
        if r[4]:
            notes[key] = r[4]
    assert set(order) == set(english) and all(english.values()), "translation is incomplete"

    def dump(name, data):
        with open(os.path.join(out, name), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, separators=(",", ":"))

    dump("quran-ar.json", {"notice": notice, "source": "https://tanzil.net", "basmala": basmala,
                           "pages": pages, "ayahs": {k: ayahs[k] for k in order}})
    dump("quran-en.json", {"name": "Saheeh International", "publisher": "Noor International Center",
                           "source": "https://quranenc.com/en/browse/english_saheeh", "version": version,
                           "info": info, "ayahs": {k: english[k] for k in order},
                           "notes": {k: notes[k] for k in order if k in notes}})
    print("wrote", len(order), "ayahs,", len(pages), "pages,", len(notes), "ayahs with footnotes, version", version)


if __name__ == "__main__":
    main(sys.argv[1])
