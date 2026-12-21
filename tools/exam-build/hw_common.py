"""
Shared engine for building per-syllabus-objective homework worksheets (student PDF)
and their matching admin-only mark-scheme PDFs, for AS 9618 Paper 2 content
(Topics 9-12). Selections are curated by hand (a list of (key, no, labels) tuples)
rather than auto-classified, since Paper 2 topics need finer-grained targeting
than the existing chapter-level build_exams.py/build_ms.py tools.

Reuses the same visual conventions as the existing homework/*.pdf and
homework-ms/*.pdf files: real PDF content embedded (vector, via show_pdf_page)
for the homework sheet; rasterised crops for the mark scheme (matching the
existing ms-*.pdf look), with the same branded cover pages and footer.
"""
import sys, os, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pymupdf as fitz
import brand

TOPY, BOTY = 64, 795
LAB = re.compile(r'^(\d{1,2})((?:\([a-z]\))?)((?:\((?:i|ii|iii|iv|v|vi|vii|viii|ix|x)\))*)$')

_els = None
_PAP = None
def load():
    global _els, _PAP
    if _els is None:
        _els = json.load(open('/tmp/ex/els.json'))
        _PAP = {}
        for k, v in _els.items():
            if re.match(r'^[sw]\d\d_2[123]$', k):
                _PAP[k] = v['meta']
    return _els, _PAP

def srcname(key):
    els, PAP = load()
    m = re.match(r'^([sw])(\d\d)_(\d\d)$', key)
    if m:
        ses, yr2, var = m.groups()
        series = ("May/June" if ses == 's' else "Oct/Nov") + " 20" + yr2
    else:
        series = PAP[key]['series']; var = PAP[key]['code'].split('/')[-1]
    return f"{series} · 9618/{var}"

def numword(doc, pg, y0, nm):
    for w in doc[pg].get_text('words'):
        if 36 <= w[0] <= 64 and re.fullmatch(r'\d{1,2}', w[4]) and int(w[4]) == nm and y0 - 3 <= w[1] <= y0 + 14:
            return fitz.Rect(w[:4])

def labword(doc, pg, y0, lab):
    for w in doc[pg].get_text('words'):
        if 62 <= w[0] <= 90 and w[4] == lab and y0 - 3 <= w[1] <= y0 + 14:
            return fitz.Rect(w[:4])

_docs = {}
def D(key):
    els, PAP = load()
    if key not in _docs:
        _docs[key] = fitz.open(PAP[key]['qp'])
    return _docs[key]

def stem_of(key, no):
    els, _ = load()
    for e in els[key]['els']:
        if e['kind'] == 'q' and e['no'] == no:
            return e

def parts_of(key, no):
    els, _ = load()
    return [e for e in els[key]['els'] if e['kind'] == 'p' and e['no'] == no]

def build_block(qn, key, no, labels):
    """Mirror build_exams.build_one's per-question item construction, for one
    manually-selected (key, no, labels) spec. labels=[] means the whole question
    (no lettered parts) or a question that has no lettered parts at all."""
    doc = D(key)
    stem = stem_of(key, no)
    pe = parts_of(key, no)
    has_parts = bool(pe)
    use_labels = labels if (has_parts and labels) else ([p['label'] for p in pe] if has_parts else [])
    newlab = {l: '(%s)' % chr(97 + i) for i, l in enumerate(use_labels)} if len(use_labels) != len(pe) or any(p['label'] != l for p, l in zip(pe, use_labels)) else {l: l for l in use_labels}
    # If selecting ALL parts in their original order/labels, keep original labels (no renumbering needed)
    all_parts = [p['label'] for p in pe]
    if use_labels == all_parts:
        newlab = {l: l for l in use_labels}
    items = []
    numdone = False
    if stem and has_parts:
        for (pg, y0, y1) in stem['slices']:
            fx = []
            if not numdone and abs(y0 - stem['y']) < 1:
                r = numword(doc, pg, y0, no)
                if r:
                    fx.append(('num', r)); numdone = True
            items.append(dict(doc=doc, pg=pg, y0=y0, y1=y1, fx=fx))
    elif stem and not has_parts:
        for k, (pg, y0, y1) in enumerate(stem['slices']):
            fx = []
            if k == 0:
                r = numword(doc, pg, y0, no)
                if r:
                    fx.append(('num', r))
            items.append(dict(doc=doc, pg=pg, y0=y0, y1=y1, fx=fx))
    if has_parts:
        for e in pe:
            if e['label'] not in use_labels:
                continue
            for k, (pg, y0, y1) in enumerate(e['slices']):
                fx = []
                if k == 0:
                    if e.get('withnum') and not numdone:
                        r = numword(doc, pg, y0, no)
                        if r:
                            fx.append(('num', r)); numdone = True
                    r = labword(doc, pg, y0, e['label'])
                    if r and newlab.get(e['label'], e['label']) != e['label']:
                        fx.append(('lab', r, newlab[e['label']]))
                items.append(dict(doc=doc, pg=pg, y0=y0, y1=y1, fx=fx))
    if not numdone and not any(f[0] == 'num' for it in items for f in it['fx']):
        if items:
            items[0]['fx'].append(('newnum',))
    marks = 0
    for it in items:
        it['qn'] = qn
        it['y0'] = max(it['y0'], 61); it['y1'] = min(it['y1'], 783.2)
    items = [it for it in items if it['y1'] - it['y0'] >= 8]
    if items and not any(f[0] in ('num', 'newnum') for it in items for f in it['fx']):
        items[0]['fx'].append(('newnum',))
    # marks: sum of marks for included labels, or stem/whole-question marks
    if has_parts:
        marks = sum(p['marks'] for p in pe if p['label'] in use_labels)
    else:
        marks = stem['marks'] if stem else 0
    return dict(qn=qn, items=items, marks=marks, key=key, no=no, labels=use_labels)

INFO_P2 = ("Cambridge AS Level Computer Science 9618", "Paper 2  Fundamental Problem-solving and Programming Skills", "11BR")

def render_homework(obj_code, obj_title, selections, out_path):
    """selections: list of (key, no, labels) tuples, one per worksheet question (in order)."""
    blocks = []
    for qn, (key, no, labels) in enumerate(selections, start=1):
        blocks.append(build_block(qn, key, no, labels))
    total = sum(b['marks'] for b in blocks)
    title, paper, cls = INFO_P2
    mins = max(10, int(round(total * 1.8 / 5.0)) * 5)
    tstr = f'{mins} minutes' if mins < 60 else (f'{mins//60} hour {mins%60} minutes' if mins % 60 else f'{mins//60} hour' + ('s' if mins//60>1 else ''))
    out_doc = fitz.open()
    W, H = 595, 842
    def new_page():
        return out_doc.new_page(width=W, height=H)
    cover = new_page()
    cover.draw_rect(fitz.Rect(0, 0, W, 92), color=None, fill=(0.07, 0.2, 0.45))
    cover.insert_text((40, 42), "iLearn Homework", fontname='hebo', fontsize=22, color=(1, 1, 1))
    cover.insert_text((40, 66), f"11BR · Topic {obj_code.split('.')[0]}: {obj_title}", fontname='helv', fontsize=12, color=(0.85, 0.9, 1))
    cover.insert_text((40, 150), title, fontname='hebo', fontsize=15)
    cover.insert_text((40, 174), paper, fontname='helv', fontsize=13)
    cover.insert_text((40, 215), f"{obj_code}  {obj_title}", fontname='hebo', fontsize=18, color=(0.07, 0.2, 0.45))
    for i, (l, v) in enumerate((('Name', ''), ('Class', ''), ('Date', ''))):
        y = 262 + i * 34
        cover.insert_text((40, y), l + ':', fontname='hebo', fontsize=11)
        cover.draw_line((95, y + 2), (555, y + 2), width=0.7)
    cover.draw_rect(fitz.Rect(40, 375, 555, 470), color=(0.07, 0.2, 0.45), width=1.5)
    cover.insert_text((60, 405), "Time allowed:", fontname='hebo', fontsize=13); cover.insert_text((190, 405), tstr, fontname='helv', fontsize=13)
    cover.insert_text((60, 435), "TOTAL MARKS:", fontname='hebo', fontsize=16, color=(0.7, 0.1, 0.1)); cover.insert_text((190, 435), f"{total}", fontname='hebo', fontsize=20, color=(0.7, 0.1, 0.1))
    cover.insert_text((60, 458), "Marks obtained:  ........ / %d" % total, fontname='helv', fontsize=11)
    ins = ["INSTRUCTIONS",
           "\u00b7 Answer all questions.",
           "\u00b7 Write your answers in the spaces provided, using a black or dark blue pen.",
           "\u00b7 Do not use an erasable pen or correction fluid.",
           "\u00b7 No calculators are allowed.",
           "INFORMATION",
           f"\u00b7 The total mark for this homework is {total}.",
           "\u00b7 The number of marks for each question or part is shown in brackets [ ].",
           f"\u00b7 This homework contains {len(blocks)} questions, drawn from real Cambridge 9618 past papers on {obj_code} {obj_title}.",
           "\u00b7 After you finish, your teacher will mark your work against the official mark scheme."]
    def wrap(text, fontname, fontsize, maxw):
        words = text.split(' ')
        lines = []; cur = ''
        for w in words:
            cand = (cur + ' ' + w).strip()
            if fitz.get_text_length(cand, fontname=fontname, fontsize=fontsize) > maxw and cur:
                lines.append(cur); cur = w
            else:
                cur = cand
        if cur:
            lines.append(cur)
        return lines
    y = 505
    MAXW = 495
    for t in ins:
        hd = t in ('INSTRUCTIONS', 'INFORMATION')
        if hd:
            y += 6
        for ln in wrap(t, 'hebo' if hd else 'helv', 10.5, MAXW):
            cover.insert_text((40, y), ln, fontname='hebo' if hd else 'helv', fontsize=10.5); y += 16
    cover.insert_text((40, 812), "Questions reproduced from Cambridge International past papers", fontname='helv', fontsize=7.5, color=(0.4, 0.4, 0.4))
    cover.insert_text((40, 822), "\u00a9 Cambridge University Press & Assessment, for classroom practice only.", fontname='helv', fontsize=7.5, color=(0.4, 0.4, 0.4))
    pg = None; y = TOPY
    def start():
        nonlocal pg, y
        pg = new_page(); y = TOPY
    start()
    def place(it):
        nonlocal y
        h = it['y1'] - it['y0']
        src = it['doc']
        rect = fitz.Rect(24, y, 572, y + h)
        clip = fitz.Rect(24, it['y0'], 572, it['y1'])
        pg.show_pdf_page(rect, src, it['pg'], clip=clip)
        dy = y - it['y0']
        for f in it['fx']:
            if f[0] == 'num':
                r = f[1] + (0, dy, 0, dy)
                pg.draw_rect(fitz.Rect(r.x0 - 3, r.y0 - 1, r.x1 + 4, r.y1 + 1), color=None, fill=(1, 1, 1))
                pg.insert_text((r.x0, r.y1 - 2.4), str(it['qn']), fontname='helv', fontsize=11)
            elif f[0] == 'lab':
                r = f[1] + (0, dy, 0, dy)
                pg.draw_rect(fitz.Rect(r.x0 - 1, r.y0 - 1, r.x1 + 2, r.y1 + 1), color=None, fill=(1, 1, 1))
                pg.insert_text((r.x0, r.y1 - 2.4), f[2], fontname='helv', fontsize=11)
            elif f[0] == 'newnum':
                pg.insert_text((38, y + 13), str(it['qn']), fontname='helv', fontsize=11)
        y += h
    for b in blocks:
        its = b['items']
        i = 0
        while i < len(its):
            grp = its[i:i + 2] if i == 0 and len(its) > 1 else its[i:i + 1]
            need = sum(g['y1'] - g['y0'] for g in grp)
            if y + need > BOTY and y > TOPY + 1:
                start()
            for g in grp:
                if y + (g['y1'] - g['y0']) <= BOTY or y <= TOPY + 1:
                    place(g)
                else:
                    start(); place(g)
            i += len(grp)
        y += 6
    if y + 30 > BOTY:
        start()
    pg.insert_text((W / 2 - 60, y + 20), "END OF HOMEWORK", fontname='hebo', fontsize=11)
    n = len(out_doc)
    for i in range(n):
        p = out_doc[i]
        if i == 0:
            brand.footer(p, None, n)
            continue
        p.insert_text((40, 34), f"11BR \u00b7 {obj_code} {obj_title}", fontname='helv', fontsize=8.5, color=(0.3, 0.3, 0.3))
        t = f"Total: {total} marks"; p.insert_text((555 - fitz.get_text_length(t, 'hebo', 9), 34), t, fontname='hebo', fontsize=9, color=(0.7, 0.1, 0.1))
        p.draw_line((40, 42), (555, 42), width=.5, color=(.6, .6, .6))
        brand.footer(p, i + 1, n)
    out_doc.set_metadata({'title': f"11BR {obj_code} {obj_title} homework ({total} marks)", 'author': 'iLearn'})
    out_doc.save(out_path, garbage=3, deflate=True)
    return dict(code=obj_code, total=total, pages=n, mins=mins, nq=len(blocks))

def render_ms(obj_code, obj_title, selections, out_path, total_marks):
    title, paper, cls = INFO_P2
    od = fitz.open(); W, H = 842, 595
    def newp():
        return od.new_page(width=W, height=H)
    cov = newp()
    cov.draw_rect(fitz.Rect(0, 0, W, 80), color=None, fill=(0.45, 0.08, 0.08))
    cov.insert_text((40, 40), "MARK SCHEME \u00b7 TEACHER COPY", fontname='hebo', fontsize=22, color=(1, 1, 1))
    cov.insert_text((40, 64), f"11BR \u00b7 Topic {obj_code.split('.')[0]} \u00b7 {obj_code} {obj_title}", fontname='helv', fontsize=12, color=(1, .9, .9))
    cov.insert_text((40, 130), title, fontname='hebo', fontsize=15); cov.insert_text((40, 152), paper, fontname='helv', fontsize=13)
    cov.insert_text((40, 200), f"Total marks: {total_marks}", fontname='hebo', fontsize=18, color=(0.7, 0.1, 0.1))
    notes = ["Official Cambridge mark scheme extracts for each question in the matching homework worksheet,",
             "with question numbers changed to match. Source of each question is shown above its rows.",
             "For teacher / admin use only. Do not give to students before they have attempted the homework.",
             "Mark scheme extracts \u00a9 Cambridge University Press & Assessment."]
    for i, t in enumerate(notes):
        cov.insert_text((40, 240 + i * 18), t, fontname='helv', fontsize=11)
    pg = None; top, bot = 48, 565
    def start():
        nonlocal pg, y
        pg = newp(); y = top
    y = bot + 1
    missing = []
    for qn, (key, no, labels) in enumerate(selections, start=1):
        rows, header = ms_rows_of(key)
        has = bool(labels)
        pe = parts_of(key, no)
        all_parts = [p['label'] for p in pe]
        use_labels = labels if (has and labels) else (all_parts if pe else [])
        newlab = {l: '(%s)' % chr(97 + i) for i, l in enumerate(use_labels)}
        if use_labels == all_parts:
            newlab = {l: l for l in use_labels}
        sel = []
        for r in rows:
            m = LAB.match(r['owner'])
            if not m or int(m.group(1)) != no:
                continue
            part = m.group(2)
            if use_labels and part and part not in use_labels:
                continue
            sel.append(r)
        if not sel:
            missing.append((qn, key, no)); continue
        if y + 16 + 40 > bot:
            start()
        pg.insert_text((30, y + 12), f"Question {qn}  \u2014  {srcname(key)}, original Q{no}" + (' ' + ','.join(use_labels) if use_labels else ''), fontname='hebo', fontsize=10, color=(0.45, 0.08, 0.08)); y += 18
        def put(pn, y0, y1, d, rw, labfix=None):
            nonlocal y
            sc = min(1.25, (W - 60) / rw); h = (y1 - y0) * sc
            if y + h > bot:
                start()
            pgobj = d[pn]; clip = fitz.Rect(0, y0 - 0.5, rw, y1 + 0.5)
            pm = pgobj.get_pixmap(clip=clip, dpi=int(150 * sc), colorspace=fitz.csGRAY)
            x0 = (W - rw * sc) / 2
            pg.insert_image(fitz.Rect(x0, y, x0 + rw * sc, y + h + 1 * sc), pixmap=pm)
            if labfix:
                t, r, newt = labfix
                rr = fitz.Rect(x0 + r.x0 * sc - 5, y + (r.y0 - y0 + 0.5) * sc - 2, x0 + r.x1 * sc + 5, y + (r.y1 - y0 + 0.5) * sc + 2)
                pg.draw_rect(rr, color=None, fill=(1, 1, 1))
                tw = fitz.get_text_length(newt, 'helv', 9.5)
                pg.insert_text(((rr.x0 + rr.x1) / 2 - tw / 2, rr.y1 - 3), newt, fontname='helv', fontsize=9.5)
            y += h
        if header:
            hd = header['doc']; hp = hd[header['pn']]; put(header['pn'], header['y0'], header['y1'], hd, hp.rect.width)
        for r in sel:
            lf = None
            if r['lab']:
                t, rect = r['lab']; m = LAB.match(t)
                newpart = newlab.get('(' + m.group(2)[1:-1] + ')', '') if (use_labels and m.group(2)) else m.group(2)
                lf = (t, rect, f"{qn}{newpart}{m.group(3)}")
            put(r['pn'], r['y0'], r['y1'], r['doc'], r['w'], lf)
        y += 8
    n = len(od)
    for i, p in enumerate(od):
        if i == 0:
            continue
        p.insert_text((30, 28), f"MARK SCHEME (teacher) \u00b7 11BR \u00b7 {obj_code} {obj_title}", fontname='helv', fontsize=8.5, color=(0.3, 0.3, 0.3))
        t = f"Total: {total_marks} marks"; p.insert_text((W - 30 - fitz.get_text_length(t, 'hebo', 9), 28), t, fontname='hebo', fontsize=9, color=(0.7, 0.1, 0.1))
        p.insert_text((W / 2 - 25, 585), f"Page {i + 1} of {n}", fontname='helv', fontsize=8.5, color=(0.3, 0.3, 0.3))
    od.save(out_path, garbage=3, deflate=True)
    return dict(code=obj_code, pages=n, missing=missing)

_ms_cache = {}
def ms_rows_of(key):
    if key in _ms_cache:
        return _ms_cache[key]
    els, PAP = load()
    path = PAP[key]['ms']
    doc = fitz.open(path); rows = []; owner = None; header = None
    for pn, pg in enumerate(doc):
        M = pg.rotation_matrix; R = pg.rect
        ys = []
        for r in pg.get_drawings():
            rr = r['rect'] * M
            if rr.height < 1.6 and rr.width > 60:
                ys.append(rr.y0)
        if not ys:
            continue
        ys = sorted(ys); bs = [ys[0]]
        for y in ys[1:]:
            if y - bs[-1] > 2.5:
                bs.append(y)
        colx = 0.2 * R.width
        words = [(fitz.Rect(w[:4]) * M, w[4]) for w in pg.get_text('words')]
        for i in range(len(bs) - 1):
            y0, y1 = bs[i], bs[i + 1]
            if y1 - y0 < 8:
                continue
            inrow = [(r, t) for r, t in words if y0 - 1 <= (r.y0 + r.y1) / 2 <= y1 and r.x1 <= colx + 3]
            lab = None
            inrow.sort(key=lambda a: a[0].x0)
            cand = [(r, t) for r, t in inrow if r.x0 > 20]
            if cand:
                for k in range(min(3, len(cand)), 0, -1):
                    jt = ''.join(t for r, t in cand[:k])
                    if LAB.match(jt) and (k == 1 or cand[k - 1][0].x1 - cand[0][0].x0 < 45):
                        rr0 = fitz.Rect(cand[0][0])
                        for r, t in cand[1:k]:
                            rr0 |= r
                        lab = (jt, rr0); break
            alltxt = ' '.join(t for r, t in words if y0 <= (r.y0 + r.y1) / 2 <= y1)
            tw_ = set(alltxt.split())
            if 'Question' in tw_ and ('Answer' in tw_ or 'Marks' in tw_) and 'Not' not in tw_ and lab is None:
                if header is None:
                    header = dict(pn=pn, y0=y0, y1=y1, doc=doc)
                continue
            if lab:
                owner = lab[0]
            if owner is None:
                continue
            rows.append(dict(pn=pn, y0=y0, y1=y1, owner=owner, lab=lab, w=R.width, doc=doc))
    _ms_cache[key] = (rows, header)
    return _ms_cache[key]
