"""Rebuild the open-model comparison. Use the same FEC bulk snapshot as audit.py."""
from collections import Counter
import csv
from datetime import datetime
from decimal import Decimal
from pathlib import Path
import re
import sys
import zipfile

src = Path(sys.argv[1])
data = Path('data')
def records(name, member, ids=None):
    with zipfile.ZipFile(src/(name+'.zip')) as z, z.open(member+'.txt') as f:
        for line in f:
            if ids is None or line[:9] in ids:
                yield line.decode('latin1').rstrip().split('|')

def save(name, columns, rows):
    with (data/name).open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(columns.split())
        writer.writerows(sorted(rows))

sample = {}
for line in (data/'open-vote.txt').read_text().splitlines():
    candidate, vote, name = line.split(' ', 2)
    sample[candidate] = (vote, name, '2026-12-10' if vote=='Senate' else '2026-09-16')
for line in (data/'members.txt').read_text().splitlines():
    candidate, name = line.split(' ', 1)
    trace = candidate in ('H6NJ05171','H4MI04126')
    sample[candidate] = ('TRACE' if trace else 'Comparison', name, '2026-12-09')
accounts = {r[9]:(r[0],r[2],*sample[r[0]]) for r in records('cn26','cn') if r[0] in sample}
assert len(accounts)==len(sample)==77
pacs = {'C00946111':'Anthropic','C00227546':'Microsoft','C00960070':'NVIDIA','C00502906':'Meta','C00428623':'Google',
        'C00360354':'Amazon','C00411116':'SpaceX','C00404483':'AMD','C00125641':'Intel'}
employers = {o:o for o in ['Anthropic','Microsoft','NVIDIA','Meta','GitHub','Mozilla','HuggingFace','MistralAI','Ollama','a16z','LinuxFoundation','Google','OpenAI','Amazon','SpaceX','AMD','Intel']}
employers.update({'MetaPlatforms':'Meta','AndreessenHorowitz':'a16z','AndreessenHorowitz(a16z)':'a16z','TheLinuxFoundation':'LinuxFoundation'})
employers.update({'AmazonCom':'Amazon', 'AmazonComServices':'Amazon', 'AmazonWebServices':'Amazon',
                  'AWS':'Amazon', 'SpaceExplorationTechnologies':'SpaceX', 'AdvancedMicroDevices':'AMD'})
aliases = {k.upper()+suffix:v for k,v in employers.items() for suffix in ('','INC','LLC','PBC','CORP','CORPORATION')}
receipts, network = [], []
totals = Counter()
def date(r):
    return r[13][4:]+'-'+r[13][:2]+'-'+r[13][2:4]

def add(r, c, org, kind):
    if not '2025-01-01' <= date(r) < accounts[c][-1] or r[18]=='X':
        return
    totals[c,org+kind] += int(r[14])
    receipts.append([c,date(r),org,kind,r[14],r[0] if kind=='PAC' else r[11],r[5],r[17],r[16],r[4],r[-1]])

for r in records('pas226','itpas2',{c.encode() for c in pacs}):
    if r[5]=='24K' and r[15] in accounts:
        # Drop the extra CAND_ID so TRAN_ID, FILE_NUM and MEMO_CD align with itcont.
        assert len(r)==22
        add(r[:16]+r[17:],r[15],pacs[r[0]],'PAC')
ltf='C00916114'
for r in records('indiv26','itcont',{c.encode() for c in accounts}|{ltf.encode(),b'C00774703'}):
    if r[0]=='C00774703':
        if r[5]=='15' and r[7] in ('ANDREESSEN, MARC','HOROWITZ, BEN') and r[18]!='X':
            network.append([r[7],r[0],date(r),r[14],r[17],r[16],r[4],r[-1]])
        continue
    if r[0]==ltf:
        if r[5]=='10' and r[7] in ('A16Z CAPITAL MANAGEMENT LLC','BROCKMAN, GREG','BROCKMAN, ANNA') and r[18]!='X':
            network.append([r[7],ltf,date(r),r[14],r[17],r[16],r[4],r[-1]])
        continue
    org = aliases.get(re.sub('[., ]','',r[11].upper()))
    if org and r[5] in ('10','15','15E'):
        add(r,r[0],org,'Individual')
for r in records('oth26','itoth',{ltf.encode()}):
    if r[5]=='24K' and r[15] in ('C00916692','C00923417') and r[18]!='X':
        network.append([ltf,r[15],date(r),r[14],r[17],r[16],r[4],r[-1]])
for rows in (receipts,network):
    assert len(rows)==len({r[-1] for r in rows})
save('open-receipts.csv','CommitteeID Date Organization Channel USD PACOrEmployer Type FilingID TransactionID ImageID FECRecordID',receipts)
save('open-network.csv','Source Destination Date USD FilingID TransactionID ImageID FECRecordID',network)
cols=[o+'Individual' for o in dict.fromkeys(employers.values())]+[o+'PAC' for o in pacs.values()]
save('open-models.csv','CandidateID Party Group Member Before CommitteeID '+' '.join(cols),
     [[*account,c]+[totals[c,k] for k in cols] for c,account in accounts.items()])

# Retain only the current version of an amended independent expenditure report.
with (src/'independent_expenditure_2026.csv').open(encoding='latin1') as f:
    reports=[r for r in csv.DictReader(f) if r['spe_id'] in (ltf,'C00916692','C00923417','C00928374')]
old={(r['spe_id'],r['prev_file_num']) for r in reports if r['prev_file_num']}
spent=[]
for r in reports:
    if (r['spe_id'],r['file_num']) in old: continue
    candidate=r['cand_id']
    # The separate Evans general-election example occurred after the roll call.
    evans = r['spe_id']=='C00928374' and candidate=='H4CO08034'
    if r['spe_id']=='C00928374' and not evans:continue
    if candidate not in sample and candidate!='H6NY12214':continue
    day=datetime.strptime(r['dissem_dt'] or r['exp_date'],'%d-%b-%y').date().isoformat()
    if not '2025-01-01' <= day < (sample[candidate][-1] if candidate in sample and not evans else '2026-12-09'):continue
    spent.append([candidate,r['spe_id'],day,r['sup_opp'],Decimal(r['exp_amo']),r['file_num'],r['tran_id'],r['image_num'],r['prev_file_num']])
assert len(spent)==len({(r[1],r[5],r[6]) for r in spent})
save('open-spending.csv','CandidateID SpenderID DisseminationOrExpenseDate SupportOrOppose USD FilingID TransactionID ImageID PreviousFiling',spent)
