"""Build the static campaign map from the public tables."""
import csv
import json
from decimal import Decimal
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
    for org in ('Anthropic', 'Microsoft', 'NVIDIA', 'Meta', 'a16z', 'OpenAI', 'Google', 'Amazon', 'SpaceX', 'AMD', 'Intel'):
        for channel in ('Individual', 'PAC'):
            total = sum(int(x['USD']) for x in entries
                        if x['Organization'] == org and x['Channel'] == channel)
            assert total == int(row.get(org + channel, 0)), (row['Member'], org, channel)
    row['entries'] = [[x[key] for key in fields] for x in entries]

assert sum(len(row['entries']) for row in rows) == len(receipts)
(site / 'people.json').write_text(json.dumps(rows, separators=(',', ':')))

# Preserve separate accounts for committee transfers and independent ads.

network = read('open-network')
support = read('open-spending')
paths = []
for spender, name in [('C00916692', 'American Mission'), ('C00923417', 'Think Big')]:
    transfers = [t for t in network if t['Source'] == 'C00916114'
                 and t['Destination'] == spender]
    ads = []
    for row in rows:
        records = [t for t in support if t['CandidateID'] == row['CandidateID']
                   and t['SpenderID'] == spender and t['SupportOrOppose'] == 'S']
        if records:
            assert len({t['TransactionID'] for t in records}) == len(records)
            ads.append(dict(id=row['CandidateID'],
                            usd=str(sum(Decimal(t['USD']) for t in records))))
    paths.append(dict(id=spender, name=name, usd=sum(int(t['USD']) for t in transfers), ads=ads))
funding = sum(int(t['USD']) for t in network if t['Source'] == 'A16Z CAPITAL MANAGEMENT LLC'
              and t['Destination'] == 'C00916114')
(site / 'network.json').write_text(json.dumps(dict(funding=funding, paths=paths, brockmans=sum(int(t['USD']) for t in network if t['Source'] in ('BROCKMAN, GREG','BROCKMAN, ANNA') and t['Destination']=='C00916114')), indent=2))
