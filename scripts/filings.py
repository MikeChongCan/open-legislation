"""Extract selected primary filings separately. Never add a joint fundraiser's gross receipts."""
import csv, zipfile, sys
from pathlib import Path
from decimal import Decimal
from collections import Counter
base=Path(sys.argv[1])
D=Path('data')
with (D/'ledger.csv').open(encoding='utf-8-sig') as f:
    ledger=list(csv.reader(f))[1:]
with (D/'summary.csv').open(encoding='utf-8-sig') as f:
    members={r[2]:r[1] for r in list(csv.reader(f))[1:]}
# Selection by report and schedule. SA12 is the attribution memo, not another check.
reports={
 '20260715':{1996381:'SA12',1994865:'SA12 SA11AI',1994332:'SA12',1993965:'SA12'},
 '20260716':{1997485:'SA12'},
 '20261015':{2023986:'SA12',2024997:'SA12'},
 '20261016':{2027137:'SA12',2026951:'SA12',2027432:'SA12'},
 '20261022':{2039153:'SA11AI',2036338:'SA11AI',2037744:'SA12'},
 '20261029':{2043226:'SA12 SA11AI'},
 '20261203':{2053957:'SA12'}}
rows=[]
seen={(r[9],r[10]) for r in ledger}
for day,files in reports.items():
    with zipfile.ZipFile(base/(day+'.zip')) as z:
        for file,lines in files.items():
            for line in z.read(str(file)+'.fec').decode('latin1').split('\n'):
                a=line.replace('"','').strip('\r').split('\x1c')
                if a[0] not in lines.split() or a[5]!='IND': continue
                if not any(x.upper().startswith('ANTHROPIC') for x in a[23:25]):continue
                if a[0]=='SA11AI' and a[42]=='X':continue
                if (str(file),a[2]) in seen: continue
                seen.add((str(file),a[2]))
                typ='AllocationMemo' if a[0]=='SA12' else 'Individual'
                if not a[23].upper().startswith('ANTHROPIC'):typ+='-OccupationField'
                rows.append([members[a[1]],a[1],a[19],typ,int(Decimal(a[20])),day,file,a[2],a[0],a[23],a[24]])
with (D/'filings.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f)
    w.writerow('Recipient CommitteeID Date Type USD DailyArchive FilingID TransactionID ScheduleLine Employer Occupation'.split())
    w.writerows(sorted(rows))
c=Counter()
for r in rows:c[r[0],r[3]]+=r[4]
print(c)
