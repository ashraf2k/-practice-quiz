import sys, os, re, json, glob
sys.path.insert(0, '/home/claude/-practice-quiz/tools/exam-build')
import pymupdf as fitz
import seg2

SRC = '/home/claude/as-papers2-src/AS papers'
SER = {'June': 's', 'November': 'w'}

def papers():
    out = []
    for qp in sorted(glob.glob(os.path.join(SRC, '9618 Computer Science * Question *  2[123].pdf'))):
        b = os.path.basename(qp)
        m = re.match(r'9618 Computer Science (June|November) (\d{4}) Question [Pp]aper\s+(\d\d)\.pdf', b)
        if not m:
            print('SKIP (no match):', b); continue
        mon, yr, var = m.groups()
        ses = SER[mon]
        yr2 = yr[2:]
        ms_glob = glob.glob(os.path.join(SRC, f'9618 Computer Science {mon} {yr} Mark Scheme  {var}.pdf'))
        if not ms_glob:
            print('NO MS for', b); continue
        key = f"{ses}{yr2}_{var}"
        series = f"{'May/June' if ses=='s' else 'Oct/Nov'} {yr}"
        out.append(dict(key=key, qp=qp, ms=ms_glob[0], series=series, code=f"9618/{var}", course='11BR'))
    return out

if __name__ == '__main__':
    existing = {}
    if os.path.exists('/tmp/ex/els.json'):
        existing = json.load(open('/tmp/ex/els.json'))
    added = 0
    for p in papers():
        doc = fitz.open(p['qp'])
        try:
            e = seg2.build(doc)
        except Exception as ex:
            print('FAILED', p['key'], ex); continue
        tot = sum(x['marks'] for x in e)
        print(p['key'], p['series'], p['code'], 'total', tot, 'els', len(e))
        existing[p['key']] = dict(meta=dict(course='11BR', code=p['code'], series=p['series'], qp=p['qp'], ms=p['ms']), els=e)
        added += 1
    json.dump(existing, open('/tmp/ex/els.json', 'w'))
    print('done, added/updated', added, 'papers; total in index:', len(existing))
