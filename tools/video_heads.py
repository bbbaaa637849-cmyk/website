"""Builds a small index ("head") for every course video: materials/vidhead/<youtube id>.vhd.gz

Half of the Drive files are fragmented MP4 (no index: seeking has to walk the whole file) and most of the others keep
their index at the very end. A head is ftyp + a complete moov + the header of one mdat that holds the whole original
file, so  head + original bytes  is a normal MP4 with its index first. The Drive files themselves are never changed.

    python tools/video_heads.py "C:/Users/SABER/Downloads/DIP Videos"      # files are matched by their exact size
"""
import gzip, json, os, struct, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'materials', 'vidhead')
u32 = lambda b, p: struct.unpack_from('>I', b, p)[0]
i32 = lambda b, p: struct.unpack_from('>i', b, p)[0]
u64 = lambda b, p: struct.unpack_from('>Q', b, p)[0]
box = lambda t, *c: struct.pack('>I', 8 + sum(map(len, c))) + t + b''.join(c)
full = lambda t, v, *c: box(t, struct.pack('>I', v << 24), *c)


def boxes(b, p=0, e=None):
    e = len(b) if e is None else e
    while p + 8 <= e:
        n, t, k = u32(b, p), bytes(b[p + 4:p + 8]), 8
        if n == 1: n, k = u64(b, p + 8), 16
        if n == 0: n = e - p
        yield t, p + k, p + n, p
        p += n


def find(b, path, p=0, e=None):
    for t, a, z, s in boxes(b, p, e):
        if t == path[0]: return (a, z, s) if len(path) == 1 else find(b, path[1:], a, z)


def runs(values):
    out = []
    for v in values:
        if out and out[-1][1] == v: out[-1][0] += 1
        else: out.append([1, v])
    return out


def fragments(b, moov):
    """Sample tables per track from all moof boxes."""
    trex, tr = {}, {}
    for t, a, z, _ in boxes(b, *find(b, [b'mvex'], *moov[:2])[:2]):
        if t == b'trex': trex[u32(b, a + 4)] = struct.unpack_from('>4I', b, a + 8)   # desc, duration, size, flags
    for t, a, z, start in boxes(b):
        if t != b'moof': continue
        for t2, a2, z2, _ in boxes(b, a, z):
            if t2 != b'traf': continue
            h = find(b, [b'tfhd'], a2, z2)[0]; fl = u32(b, h) & 0xffffff; tid = u32(b, h + 4); p = h + 8
            _, dur, size, flags = trex[tid]; base = start
            if fl & 1: base = u64(b, p); p += 8
            if fl & 2: p += 4
            if fl & 8: dur = u32(b, p); p += 4
            if fl & 16: size = u32(b, p); p += 4
            if fl & 32: flags = u32(b, p)
            d = find(b, [b'tfdt'], a2, z2)[0]; at = u64(b, d + 4) if b[d] else u32(b, d + 4)
            T = tr.setdefault(tid, dict(dts=[], size=[], cts=[], key=[], chunk=[], end=0)); pos = base
            for t3, a3, _, _ in boxes(b, a2, z2):
                if t3 != b'trun': continue
                rf = u32(b, a3) & 0xffffff; n = u32(b, a3 + 4); p = a3 + 8; first = None
                if rf & 1: pos = base + i32(b, p); p += 4
                if rf & 4: first = u32(b, p); p += 4
                T['chunk'].append((pos, n))
                for i in range(n):
                    sd, ss, sf, sc = dur, size, flags, 0
                    if i == 0 and first is not None: sf = first
                    if rf & 0x100: sd = u32(b, p); p += 4
                    if rf & 0x200: ss = u32(b, p); p += 4
                    if rf & 0x400: sf = u32(b, p); p += 4
                    if rf & 0x800: sc = i32(b, p); p += 4
                    T['dts'].append(at); T['size'].append(ss); T['cts'].append(sc); T['key'].append(not sf & 0x10000)
                    at += sd; pos += ss
            T['end'] = at
    return tr


def stbl(stsd, T, delta):
    d = T['dts'] + [T['end']]; steps = [y - x for x, y in zip(d, d[1:])]
    assert min(steps) >= 0 and T['dts'][0] == 0
    pair = lambda r: struct.pack('>I', len(r)) + b''.join(struct.pack('>Ii', n, v) for n, v in r)
    out = [stsd, full(b'stts', 0, pair(runs(steps)))]
    if any(T['cts']): out.append(full(b'ctts', 1 if min(T['cts']) < 0 else 0, pair(runs(T['cts']))))
    if not all(T['key']):
        k = [i + 1 for i, x in enumerate(T['key']) if x]; out.append(full(b'stss', 0, struct.pack(f'>I{len(k)}I', len(k), *k)))
    sc, last = [], None
    for i, (_, n) in enumerate(T['chunk']):
        if n != last: sc.append((i + 1, n, 1)); last = n
    out.append(full(b'stsc', 0, struct.pack('>I', len(sc)), *[struct.pack('>3I', *x) for x in sc]))
    out.append(full(b'stsz', 0, struct.pack(f'>II{len(T["size"])}I', 0, len(T['size']), *T['size'])))
    out.append(full(b'stco', 0, struct.pack(f'>I{len(T["chunk"])}I', len(T['chunk']), *[p + delta for p, _ in T['chunk']])))
    return box(b'stbl', *out)


def with_duration(raw, name, value):
    """raw = whole mvhd/tkhd/mdhd box, duration field replaced."""
    r = bytearray(raw); v = r[8]; at = {b'mvhd': (24, 32), b'mdhd': (24, 32), b'tkhd': (28, 36)}[name][v]
    struct.pack_into('>Q' if v else '>I', r, at, value)
    return bytes(r)


def build(b, delta):
    """moov whose chunk offsets are moved by delta; tables are made from the fragments when there are any."""
    moov = find(b, [b'moov']); frag = fragments(b, moov) if find(b, [b'mvex'], *moov[:2]) else None

    def copy(a, z, ctx):
        out = []
        for t, p, q, s in boxes(b, a, z):
            raw = bytes(b[s:q])
            if t == b'trak':
                h = find(b, [b'tkhd'], p, q)[0]; tid = u32(b, h + (20 if b[h] else 12))
                m = find(b, [b'mdia', b'mdhd'], p, q)[0]; out.append(box(t, copy(p, q, (tid, u32(b, m + (20 if b[m] else 12))))))
            elif t in (b'mdia', b'minf'): out.append(box(t, copy(p, q, ctx)))
            elif t in (b'mvex', b'udta', b'free'): continue
            elif frag and t in (b'mvhd', b'tkhd'): out.append(with_duration(raw, t, round(total * scale) if t == b'mvhd' else round(frag[ctx[0]]['end'] / ctx[1] * scale)))
            elif frag and t == b'mdhd': out.append(with_duration(raw, t, frag[ctx[0]]['end']))
            elif t == b'stbl' and frag:
                d = find(b, [b'stsd'], p, q); out.append(stbl(bytes(b[d[2]:d[1]]), frag[ctx[0]], delta))
            elif t == b'stbl': out.append(box(t, copy(p, q, ctx)))
            elif t == b'stco' or t == b'co64':
                w = 'Q' if t == b'co64' else 'I'; n = u32(b, p + 4); v = struct.unpack_from(f'>{n}{w}', b, p + 8)
                out.append(full(t, 0, struct.pack(f'>I{n}{w}', n, *[x + delta for x in v])))
            else: out.append(raw)
        return b''.join(out)
    h = find(b, [b'mvhd'], *moov[:2])[0]; scale = u32(b, h + (20 if b[h] else 12)); total = 0
    if frag:
        assert not any(find(b, [b'edts'], a, z) for t, a, z, _ in boxes(b, *moov[:2]) if t == b'trak'), 'edit list in a fragmented file'
        for t, a, z, _ in boxes(b, *moov[:2]):
            if t == b'trak':
                k = find(b, [b'tkhd'], a, z)[0]; m = find(b, [b'mdia', b'mdhd'], a, z)[0]
                total = max(total, frag[u32(b, k + (20 if b[k] else 12))]['end'] / u32(b, m + (20 if b[m] else 12)))
    return box(b'moov', copy(*moov[:2], None)), bool(frag)


def head(b):
    ftyp = find(b, [b'ftyp']); ftyp = bytes(b[ftyp[2]:ftyp[1]])
    size = len(ftyp) + len(build(b, 0)[0]) + 16; moov, frag = build(b, size)
    h = ftyp + moov + struct.pack('>I4sQ', 1, b'mdat', 16 + len(b)); assert len(h) == size
    return h, frag


if __name__ == '__main__':
    p = os.path.join(ROOT, 'materials', 'manifest.json'); raw = open(p, encoding='utf8').read(); m = json.loads(raw)
    files = {os.path.getsize(os.path.join(sys.argv[1], f)): os.path.join(sys.argv[1], f) for f in os.listdir(sys.argv[1])}
    os.makedirs(OUT, exist_ok=True); sum_ = 0
    for g in m['videos']['groups']:
        for x in g['items']:
            f = files.get(x.get('bytes'))
            if not f: print('no local file for', x['id']); continue
            h, frag = head(open(f, 'rb').read()); z = gzip.compress(h, 9, mtime=0); sum_ += len(z)
            open(os.path.join(OUT, x['id'] + '.vhd.gz'), 'wb').write(z); x['head'] = len(h)
            print(f"{x['id']} {'fragmented' if frag else 'plain':10} {len(h) / 1e3:7.0f} KB → {len(z) / 1e3:6.0f} KB")
    open(p, 'w', encoding='utf8', newline='').write(json.dumps(m, ensure_ascii=False, separators=(',', ':')) + ('\n' if raw.endswith('\n') else ''))
    print('total', round(sum_ / 1e6, 1), 'MB')
