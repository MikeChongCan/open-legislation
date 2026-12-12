"""Read Census 2024 1:5m state/CD119 polygon ZIPs. Output display coordinates only."""
import json
import math
import struct
import sys
from pathlib import Path
from zipfile import ZipFile


def polygons(name):
    with ZipFile(Path(sys.argv[1]) / (name + '.zip')) as z:
        def read(ext):
            return z.read(next(n for n in z.namelist() if n.endswith(ext)))
        dbf, shp = read('.dbf'), read('.shp')
    count, header, stride = struct.unpack_from('<IHH', dbf, 4)
    fields = [(dbf[i:i+11].rstrip(b'\0').decode(), dbf[i+16])
              for i in range(32, header-1, 32)]
    offset = 100
    for i in range(count):
        row = {}
        pos = header + i * stride + 1
        for key, width in fields:
            row[key] = dbf[pos:pos+width].decode().strip()
            pos += width
        number, length = struct.unpack_from('>II', shp, offset)
        offset += 8
        assert number == i+1 and struct.unpack_from('<i', shp, offset)[0] == 5
        parts, size = struct.unpack_from('<ii', shp, offset+36)
        starts = [*struct.unpack_from(f'<{parts}i', shp, offset+44), size]
        start = offset + 44 + parts*4
        points = list(struct.iter_unpack('<dd', shp[start:start+size*16]))
        yield row, [points[a:b] for a,b in zip(starts,starts[1:])]
        offset += 2 * length


def simplify(line):
    if len(line) < 3:
        return line
    (x,y),(u,v) = line[0],line[-1]
    length = math.hypot(u-x,v-y)
    distances = [abs((u-x)*(b-y)-(v-y)*(a-x))/length if length else
                 math.hypot(a-x,b-y) for a,b in line]
    if max(distances) < 0.42:
        return [line[0],line[-1]]
    i = distances.index(max(distances))
    return simplify(line[:i+1])[:-1]+simplify(line[i:])


def project(rings):
    xs,ys = zip(*(point for ring in rings for point in ring))
    x,y = (max(xs)+min(xs))/2, (max(ys)+min(ys))/2
    ratio = math.cos(math.radians(y))
    scale = min(292/((max(xs)-min(xs))*ratio),216/(max(ys)-min(ys)))
    def convert(source):
        result = []
        for ring in source:
            line = simplify([(165+(a-x)*ratio*scale,130-(b-y)*scale) for a,b in ring])
            if len(line)>3:
                result.append([[round(a,1),round(b,1)] for a,b in line])
        assert result
        return result
    return convert


people = json.loads(Path('people.json').read_text())
bills = json.loads(Path('bills.json').read_text())
states = {r['STUSPS']:(r['STATEFP'],rings) for r,rings in polygons('state')}
districts = {r['GEOID']:rings for r,rings in polygons('cd119')}
atlas = {}
for p in people:
    code = p['State']
    seat = bills[p['Bioguide']]['district']
    fips, rings = states[code]
    transform = project(rings)
    atlas[code] = transform(rings)
    if seat:
        atlas[code+str(seat)] = transform(districts[fips+f'{seat:02}'])
Path('atlas.json').write_text(json.dumps(atlas,separators=(',',':')))
print(len(atlas),'state and district shapes')
