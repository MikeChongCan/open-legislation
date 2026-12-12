"""Build the static campaign map from the public tables."""
import csv
import json
from pathlib import Path

site = Path(__file__).resolve().parents[1]


def read(name):
    with (site / 'data' / f'{name}.csv').open(encoding='utf-8-sig') as stream:
        return list(csv.DictReader(stream))


rows = read('open-models')
portraits = {p['CandidateID']: p for p in read('portraits')}
receipts = read('open-receipts')
fields = ('Date', 'Organization', 'Channel', 'USD', 'FilingID', 'ImageID')
assert len(rows) == len({r['CandidateID'] for r in rows}) == 77
for row in rows:
    row.update(portraits[row['CandidateID']])
    assert (site / 'assets' / 'portraits' / (row['Bioguide'] + '.jpg')).is_file()
    entries = [x for x in receipts if x['CommitteeID'] == row['CommitteeID']]
    for org in ('Anthropic', 'Microsoft', 'NVIDIA', 'Meta', 'a16z'):
        for channel in ('Individual', 'PAC'):
            total = sum(int(x['USD']) for x in entries
                        if x['Organization'] == org and x['Channel'] == channel)
            assert total == int(row.get(org + channel, 0)), (row['Member'], org, channel)
    row['entries'] = [[x[key] for key in fields] for x in entries]

assert sum(len(row['entries']) for row in rows) == len(receipts)
(site / 'people.json').write_text(json.dumps(rows, separators=(',', ':')))
