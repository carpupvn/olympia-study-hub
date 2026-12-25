"""Thu thập dữ kiện có cấu trúc CC0 từ Wikidata theo từng nhóm nhỏ."""
import argparse
import json
import pathlib
import time
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "content" / "facts"
ENDPOINT = "https://query.wikidata.org/sparql"

def query_for(cls, prop, limit, min_links=8, date=False, extra=""):
    unique = f"FILTER NOT EXISTS {{ ?item wdt:{prop} ?other . FILTER(?other != ?answer) }}" if not date else ""
    labels = "" if date else 'SERVICE wikibase:label { bd:serviceParam wikibase:language "vi,en". }'
    select = "?item ?itemLabel ?answer" if date else "?item ?itemLabel ?answer ?answerLabel"
    if date:
        labels = 'SERVICE wikibase:label { bd:serviceParam wikibase:language "vi,en". }'
    return f"""SELECT {select} WHERE {{
      {{ SELECT ?item ?answer WHERE {{
        ?item wdt:P31 wd:{cls}; wdt:{prop} ?answer .
        ?item wikibase:sitelinks ?links . FILTER(?links >= {min_links})
        {unique} {extra}
      }} LIMIT {limit} }}
      {labels}
    }}"""

def fetch(query):
    url = ENDPOINT + "?" + urllib.parse.urlencode({"query": query, "format": "json"})
    request = urllib.request.Request(url, headers={
        "User-Agent": "OlympiaStudyHub/1.0 (educational CC0 fact compilation)",
        "Accept": "application/sparql-results+json"
    })
    with urllib.request.urlopen(request, timeout=75) as response:
        return json.load(response)["results"]["bindings"]

# Các lớp và thuộc tính được chọn theo ý nghĩa của câu hỏi.
SPECS = {
    "geo-city": ("Q515", "P17", 1300, 12, False, "", "Thành phố", "{item} thuộc quốc gia nào?"),
    "geo-capital": ("Q6256", "P36", 350, 5, False, "", "Thủ đô", "Thủ đô của {item} là thành phố nào?"),
    "history-battle": ("Q178561", "P580", 900, 10, True, "", "Niên đại sự kiện", "Trận {item} bắt đầu vào năm nào?"),
    "history-state": ("Q3024240", "P571", 500, 8, True, "", "Quốc gia lịch sử", "{item} được thành lập vào năm nào?"),
    "lit-novel": ("Q826", "P50", 1300, 8, False, "", "Tiểu thuyết", "Ai là tác giả tiểu thuyết {item}?"),
    "lit-story": ("Q49084", "P50", 600, 8, False, "", "Truyện ngắn", "Ai là tác giả truyện ngắn {item}?"),
    "lit-poem": ("Q5185279", "P50", 600, 8, False, "", "Thơ", "Ai là tác giả bài thơ {item}?"),
    "art-painting": ("Q3305213", "P170", 1300, 10, False, "", "Hội họa", "Ai sáng tác bức tranh {item}?"),
    "art-sculpture": ("Q860861", "P170", 600, 8, False, "", "Điêu khắc", "Ai là tác giả tác phẩm điêu khắc {item}?"),
    "art-building": ("Q811979", "P84", 500, 10, False, "", "Kiến trúc", "Ai là kiến trúc sư của công trình {item}?"),
    "soc-org": ("Q484652", "P159", 900, 8, False, "", "Tổ chức quốc tế", "Trụ sở chính của tổ chức {item} đặt tại đâu?"),
    "soc-founded": ("Q484652", "P571", 700, 8, True, "", "Tổ chức quốc tế", "Tổ chức {item} được thành lập vào năm nào?"),
    "econ-currency": ("Q6256", "P38", 350, 5, False, "", "Tiền tệ", "Đơn vị tiền tệ của {item} là gì?"),
    "econ-people": ("Q5", "P19", 600, 15, False, "?item wdt:P106 wd:Q188094 .", "Nhà kinh tế", "Nhà kinh tế {item} sinh tại đâu?"),
    "science-element": ("Q11344", "P1086", 150, 0, False, "", "Nguyên tố", "Số hiệu nguyên tử của {item} là gì?"),
    "science-planet": ("Q634", "P575", 500, 10, True, "", "Thiên văn", "Vật thể {item} được phát hiện vào năm nào?"),
    "science-compound": ("Q11173", "P274", 1100, 15, False, "", "Hóa học", "Công thức hóa học của {item} là gì?"),
}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("spec", nargs="*", choices=list(SPECS))
    args = parser.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    for name in args.spec:
        cls, prop, limit, links, date, extra, topic, template = SPECS[name]
        try:
            data = fetch(query_for(cls, prop, limit, links, date, extra))
            records = []
            for row in data:
                item = row["item"]["value"].rsplit("/", 1)[-1]
                label = row.get("itemLabel", {}).get("value", "")
                answer = row["answer"]["value"]
                if date:
                    import re
                    match = re.match(r"^(-?\d{4,})-", answer)
                    if not match: continue
                    year = int(match.group(1))
                    answer = ("năm " + str(-year) + " TCN") if year < 0 else ("năm " + str(year))
                else:
                    answer = row.get("answerLabel", {}).get("value", answer)
                if not label or not answer or label.startswith("Q") or answer.startswith("Q"): continue
                records.append({"id":item, "label":label, "answer":answer})
            (OUT / (name + ".json")).write_text(json.dumps({
                "source":"Wikidata CC0", "topic":topic, "template":template,
                "records":records
            }, ensure_ascii=False, indent=2), encoding="utf-8")
            print(name, len(records), flush=True)
        except Exception as exc:
            print(name, "FAILED", str(exc), flush=True)
        time.sleep(2)

if __name__ == "__main__":
    main()
