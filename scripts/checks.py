"""Generate the compact comparison and Lean witnesses from the two ledgers."""
import csv
from pathlib import Path
from collections import Counter

def read(file):
    with Path('data',file+'.csv').open(encoding='utf-8-sig') as f:
        return list(csv.reader(f))[1:]

members={r[2]:(r[0],r[1]) for r in read('summary')}
col=Counter()
gifts=[]
def record(c,channel,date,amount):
    if c not in members:return
    col[c,channel]+=amount
    if channel in ['个人','PAC','补录','分配备注','微软PAC'] and amount>0:
        gifts.append(f'  ⟨"{channel}", "{c}", {date.replace("-","")}, {amount}⟩')
for name,c,date,org,channel,amt,*_ in read('ledger'):
    if org=='Anthropic':record(c,channel,date,int(amt))
    if org=='Microsoft' and channel=='PAC':record(c,'微软PAC',date,int(amt))
for name,c,date,channel,amt,*_ in read('filings'):
    record(c,'补录' if channel=='个人' else channel,date,int(amt))
labels='个人 PAC 补录 分配备注 个人-职业栏 分配备注-职业栏 微软PAC'.split()
with open('data/comparison.csv','w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f)
    w.writerow(['候选人ID','议员','主委员会']+labels)
    for c,(k,name) in members.items():
        w.writerow([k,name,c]+[col[c,j] for j in labels])
sen=[c for c,(k,n) in members.items() if k.startswith('S')]
print('Senate',[(j,sum(col[c,j] for c in sen)) for j in labels])
assert len(sen)==23 and sum(col[c,'PAC']>0 for c in sen)==11
assert sum(col[c,'PAC'] for c in sen)==26500
assert sum(col[c,'个人'] for c in sen)==222100
assert sum(col[c,'个人']+col[c,'补录'] for c in ['C00573949','C00561530'])==45750
# Restrict proof to the amounts claimed below. Do not treat a missing row as a fact about all time.
focus=[g for g in gifts if any(c in g for c in ['C00573949','C00561530','C00832436'])]
lines=',\n'.join(focus)
Path('Capture/Amounts.lean').write_text('''-- 由 scripts/checks.py 生成。只检查所列记录。
import Capture.Reason
namespace Capture
def selected : List Gift := [
'''+lines+''']
def tracePersonal (c : String) : Nat :=
  totalBefore selected "个人" c 20261209 + totalBefore selected "补录" c 20261209

theorem trace_breakdown :
    tracePersonal "C00573949" = 14000 ∧ tracePersonal "C00561530" = 31750 ∧
    tracePersonal "C00573949" + tracePersonal "C00561530" = 45750 := by decide
theorem microsoft_before_trace :
    totalBefore selected "微软PAC" "C00573949" 20261209 = 2500 ∧
    totalBefore selected "微软PAC" "C00561530" 20261209 = 0 := by decide
theorem ricketts_through_q3 :
    totalBefore selected "分配备注" "C00832436" 20261001 = 52500 ∧
    totalBefore selected "PAC" "C00832436" 20261001 = 2000 := by decide
theorem scrutiny_predates_first_listed_gift :
    totalBefore selected "个人" "C00561530" 20250417 = 0 ∧
    totalBefore selected "补录" "C00561530" 20250417 = 0 ∧
    totalBefore selected "个人" "C00561530" 20250930 = 4000 := by decide
end Capture
''')
