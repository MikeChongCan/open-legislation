"""Generate all sponsored H.R. and S. bills and selected topical cosponsorships."""
import json
import re
import sys
from pathlib import Path
from xml.etree import ElementTree
from zipfile import ZipFile

site = Path(__file__).resolve().parents[1]
root = Path(sys.argv[1])
cutoff = '2026-12-12'
people = json.loads((site / 'people.json').read_text())
members = {x['id']['bioguide']: x for x in json.loads((root / 'members.json').read_text())}
profiles = {}
for person in people:
    key = person['Bioguide']
    terms = [t for t in members[key]['terms'] if t['start'] <= cutoff]
    term = terms[-1]
    assert term['state'] == person['State'] and term['end'] >= cutoff
    profiles[key] = dict(district=term.get('district'), site=term['url'],
                         house=min((t['start'] for t in terms if t['type']=='rep'), default=None),
                         senate=min((t['start'] for t in terms if t['type']=='sen'), default=None),
                         sponsored=[], cosponsored=[])

topic = re.compile(r'\b(AI|artificial intelligence|deepfakes?|machine learning|open[- ]weight|semiconductors?|advanced computing|export controls?|foundation models?)\b',re.I)
seen = set()
for chamber in ('hr','s'):
    with ZipFile(root / (chamber+'.zip')) as archive:
        for path in archive.namelist():
            if not path.endswith('.xml'):
                continue
            bill = ElementTree.fromstring(archive.read(path)).find('bill')
            number = chamber + bill.findtext('number')
            assert number not in seen
            seen.add(number)
            day = bill.findtext('introducedDate')
            if not day or day>cutoff:
                continue
            title = bill.findtext('title')
            titles = [title]+[x.text or '' for x in bill.findall('titles/item/title')]
            match = any(topic.search(x) for x in titles)
            for role in ('sponsored','cosponsored'):
                if role == 'cosponsored' and not match:
                    continue
                for item in bill.findall(role[:-2]+'s/item'):
                    key = item.findtext('bioguideId')
                    if key not in profiles or item.findtext('sponsorshipWithdrawnDate'):
                        continue
                    date = item.findtext('sponsorshipDate') or day
                    if date <= cutoff:
                        profiles[key][role].append([number,date,title,match])
for data in profiles.values():
    for field in ['sponsored','cosponsored']:
        data[field].sort(key=lambda a:(a[3],a[1],a[0]),reverse=True)
    assert data['sponsored'], data['site']
assert any(r[0]=='hr11301' for r in profiles['G000583']['sponsored'])
assert any(r[0]=='hr11301' for r in profiles['M001194']['cosponsored'])
print(len(seen),len(profiles),sum(len(x['sponsored']) for x in profiles.values()),sum(len(x['cosponsored']) for x in profiles.values()))
(site/'bills.json').write_text(json.dumps(profiles,ensure_ascii=False,separators=(',',':')))
