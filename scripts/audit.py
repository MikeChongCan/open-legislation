"""Run from repo root: python3 scripts/audit.py DIRECTORY_WITH_FEC_ZIPS"""
from pathlib import Path
import csv, re, sys, zipfile
from collections import Counter

src = Path(sys.argv[1])
out = Path('data')
def rows(archive, member, pattern=None):
    with zipfile.ZipFile(src/(archive+'.zip')) as z, z.open(member+'.txt') as f:
        for line in f:
            if pattern is None or pattern.search(line):
                yield line.decode('latin1').rstrip().split('|')

def write(name, header, records):
    with (out/name).open('w',encoding='utf-8-sig',newline='') as f:
        w=csv.writer(f)
        w.writerow(header.split())
        w.writerows(records)

members=dict(l.split(' ',1) for l in (out/'members.txt').read_text().splitlines())
candidates={r[0]:r[9] for r in rows('cn26','cn') if r[0] in members}
principal={candidates[k]:v for k,v in members.items()}
assert len(principal)==len(members)==29
extra={'C00652164':'Jersey Values PAC','C00583526':'TULIP PAC','C00583161':'Mast Victory Committee',
       'C00927939':'Crawford Victory Committee','C00832949':'Pete Ricketts Victory Fund',
       'C00938795':'Moolenaar Victory Fund','C00930503':'Public First'}
names={**principal,**extra}
pacs={'C00946111':'Anthropic','C00227546':'Microsoft','C00960070':'NVIDIA',
      'C00428623':'Google','C00360354':'Amazon','C00502906':'Meta','C00411116':'SpaceX'}
keys=set()
ledger=[]
counts=Counter()
def add(r,committee,org,source):
    t=r[13]
    date=t[4:]+'-'+t[:2]+'-'+t[2:4]
    if not '2025-01-01'<=date<='2026-12-09' or r[18]=='X': return
    key=(source,r[-1])
    assert key not in keys,key
    keys.add(key)
    amt=int(r[14])
    counts[committee,org,source]+=amt
    ledger.append([names[committee],committee,date,org,source,amt,r[0] if source=='PAC' else r[11],r[5],r[3],r[17],r[16],r[4],r[-1]])

for r in rows('pas226','itpas2'):
    if r[0] in pacs and r[15] in principal and r[5]=='24K':
        # Drop the extra CAND_ID so TRAN_ID, FILE_NUM and MEMO_CD align with itcont.
        assert len(r)==22
        add(r[:16]+r[17:],r[15],pacs[r[0]],'PAC')
for r in rows('indiv26','itcont',re.compile(b'^(?:'+b'|'.join(k.encode() for k in names)+rb')\|')):
    if r[5] not in {'10','15','15E'}: continue
    employer=re.sub('[., ]','',r[11].upper())
    for org in ['Anthropic','Microsoft','NVIDIA','OpenAI']:
        if employer in {org.upper()+s for s in ('','PBC','CORP','CORPORATION','INC','LLC')}:
            add(r,r[0],org,'Individual')
write('ledger.csv','Recipient CommitteeID Date Organization Channel USD DonorPACOrReportedEmployer Type Election FilingID TransactionID ImageID FECRecordID',sorted(ledger))
cols=[(o,'Individual') for o in ['Anthropic','Microsoft','NVIDIA','OpenAI']]+[(o,'PAC') for o in pacs.values()]
write('summary.csv','CandidateID Recipient CommitteeID '+' '.join(o+s for o,s in cols),
      ([k,v,candidates[k]]+[counts[candidates[k],o,s] for o,s in cols] for k,v in members.items()))
