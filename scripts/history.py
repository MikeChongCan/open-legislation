"""MSVPAC reports, including reversals. One row per Schedule B entry."""
import sys,zipfile,csv
from pathlib import Path
from collections import Counter
counts=Counter()
with open('data/microsoft.csv','w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f)
    w.writerow('Cycle PrincipalCommitteeID Date USD ImageID FilingID TransactionID Memo'.split())
    for year in range(14,27,2):
        with zipfile.ZipFile(Path(sys.argv[1])/f'pas2{year}.zip') as z:
            for line in z.open('itpas2.txt'):
                if not line.startswith(b'C00227546|'):continue
                a=line.decode('latin1').split('|')
                if a[15] not in ['C00573949','C00561530'] or a[5]!='24K':continue
                w.writerow([2000+year,a[15],a[13],a[14],a[4],a[18],a[17],a[19]])
                if a[19]!='X':counts[year,a[15]]+=int(a[14])
print(counts)
