#!/usr/bin/env python3
"""chang-ppt Layout B: move the bottom takeaway (2 lines) under the title,
re-center body shapes, unify colors, and add a part list to divider slides.
Masters, notes, charts and tables are preserved. Usage:
    python apply_layout_b.py in.pptx out.pptx
"""
import re, sys, zipfile

E = 6350  # EMU per px at 1920x1080 on 16:9 (12192000 / 1920)
W = 1754
PARTS = [
    "일반인은 왜 헷갈리는가",
    "RSI: 메타인지를 흉내 내 획기적인 결과를 내다",
    "보상 해킹과 AI식 집단지성",
    "이런 현상은 RSI 이전에도 있었다",
    "왜 이렇게 행동하는가: 인류의 역사를 학습한 AI",
    "AI에게 의식이 있는가",
    "중국의 무단 증류와 향후 전망",
    "인류의 명운이 걸린 논의에 동참하려면",
]  # 덱마다 목차에서 읽어 오도록 바꿔도 된다
COLOR_MAP = [("7C3AED", "384D81"), ("0F766E", "384D81"), ("EAF6F3", "EEF2F6"), ("3A86FF", "2563EB")]

OFF = re.compile(r'<a:off x="(-?\d+)" y="(-?\d+)"/>')
EXT = re.compile(r'<a:ext cx="(\d+)" cy="(\d+)"/>')
EL = re.compile(r'<p:(sp|cxnSp|pic|graphicFrame)>.*?</p:\1>', re.S)


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;")


def est_w(t, px):
    w = 0
    for ch in t:
        if "가" <= ch <= "힣": w += px * 0.93
        elif ch.isupper() or ch.isdigit(): w += px * 0.62
        elif ch.isspace(): w += px * 0.28
        else: w += px * 0.52
    return w


def set_box(s, x, y, w, h):
    s = OFF.sub(f'<a:off x="{int(x*E)}" y="{int(y*E)}"/>', s, count=1)
    return EXT.sub(f'<a:ext cx="{int(w*E)}" cy="{int(h*E)}"/>', s, count=1)


def rect(i, x, y, w, h, fill):
    return (f'<p:sp><p:nvSpPr><p:cNvPr id="{i}" name="Divider {i}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>'
            f'<p:spPr><a:xfrm><a:off x="{x*E}" y="{y*E}"/><a:ext cx="{w*E}" cy="{h*E}"/></a:xfrm>'
            f'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="{fill}"/></a:solidFill>'
            f'<a:ln><a:noFill/></a:ln></p:spPr></p:sp>')


def run(t, sz, c, b):
    return (f'<a:r><a:rPr lang="ko-KR" sz="{sz}" b="{1 if b else 0}" dirty="0"><a:solidFill><a:srgbClr val="{c}"/>'
            f'</a:solidFill><a:latin typeface="Pretendard"/><a:ea typeface="Pretendard"/></a:rPr><a:t>{esc(t)}</a:t></a:r>')


def textbox(i, x, y, w, h, paras):
    return (f'<p:sp><p:nvSpPr><p:cNvPr id="{i}" name="PartList {i}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>'
            f'<p:spPr><a:xfrm><a:off x="{x*E}" y="{y*E}"/><a:ext cx="{w*E}" cy="{h*E}"/></a:xfrm>'
            f'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>'
            f'<p:txBody><a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0" anchor="ctr"/><a:lstStyle/>{paras}</p:txBody></p:sp>')


def transform(x):
    start, end = x.index("<p:spTree>"), x.rindex("</p:spTree>")
    tree = x[start:end]
    els = []
    for m in EL.finditer(tree):
        s = m.group(0)
        o, e = OFF.search(s), EXT.search(s)
        if not o or not e: continue
        t = "".join(re.findall(r"<a:t>([^<]*)", s))
        els.append(dict(s=s, x=int(o[1])/E, y=int(o[2])/E, w=int(e[1])/E, h=int(e[2])/E, t=t))
    max_id = max(int(v) for v in re.findall(r'<p:cNvPr id="(\d+)"', x))
    repl, add, note = {}, "", "skip"

    pt = next((el for el in els if re.fullmatch(r"Part \d", el["t"])), None)
    if pt and len(els) <= 3:
        n = int(pt["t"][5:])
        ttl = next(el for el in els if el is not pt and el["t"])
        repl[pt["s"]] = set_box(pt["s"], 132, 400, 1000, 72)
        repl[ttl["s"]] = set_box(ttl["s"], 132, 474, 960, 220).replace('sz="3000"', 'sz="3600"')
        paras = "".join(
            f'<a:p><a:pPr><a:spcBef><a:spcPts val="900"/></a:spcBef></a:pPr>'
            f'{run(f"Part {k+1}    ", 1300, "2563EB" if k+1 == n else "7F8FA9", k+1 == n)}'
            f'{run(p, 1300, "1B2A4A" if k+1 == n else "7F8FA9", k+1 == n)}</a:p>' for k, p in enumerate(PARTS))
        max_id += 1; add += rect(max_id, 1150, 300, 2, 480, "DDE2EA")
        max_id += 1; add += textbox(max_id, 1196, 290, 690, 500, paras)
        note = f"part{n}"
    else:
        src = next((el for el in els if el["y"] >= 990 and el["t"].startswith("출처")), None)
        tk = sorted([el for el in els if el["t"] and el["w"] >= 1700 and 650 < el["y"] < 1000 and el is not src],
                    key=lambda el: el["y"])[-2:]
        if len(tk) == 2:
            hd, sb = tk
            hsz, hl = 1900, 1
            if est_w(hd["t"], 38) > W:
                hsz = 1700
                if est_w(hd["t"], 34) > W: hl = 2
            hH = (hsz/50)*1.35 if hl == 1 else 2*34*1.3+4
            sl = 2 if est_w(sb["t"], 26) > W else 1
            sH = sl*26*1.4+4
            hy = 134; sy = round(hy+hH+4); dy = round(sy+sH+10); top = dy+22
            body = [el for el in els if el not in tk and el is not src and 126 <= el["y"] < hd["y"]]
            if body:
                bmin = min(el["y"] for el in body); bmax = max(el["y"]+el["h"] for el in body)
                d = top + max(0, (995-top-(bmax-bmin))/2) - bmin
                xmin = min(el["x"] for el in body); xmax = max(el["x"]+el["w"] for el in body)
                cx0 = (xmin+xmax)/2; CX = 94+W/2
                k = 1  # 가로 가운데만. 폭 축소는 줄바꿈 증가로 겹침을 만들어 쓰지 않는다
                for el in body:
                    pic = el["s"].startswith("<p:pic>")
                    nx = CX+(el["x"]-cx0)*k+(el["w"]*(k-1)/2 if pic else 0)
                    s2 = OFF.sub(lambda m: f'<a:off x="{round(nx*E)}" y="{round(int(m[2])+d*E)}"/>', el["s"], count=1)
                    if k < 1 and not pic:
                        s2 = EXT.sub(lambda m: f'<a:ext cx="{round(el["w"]*k*E)}" cy="{m[2]}"/>', s2, count=1)
                        s2 = re.sub(r'<a:gridCol w="(\d+)"', lambda m: f'<a:gridCol w="{round(int(m[1])*k)}"', s2)
                    repl[el["s"]] = s2
                note = f"bottom={round(bmax+d)}" + (" OVER" if bmax+d > 1000 else "")
            repl[hd["s"]] = (set_box(hd["s"], 94, hy, W, round(hH)).replace('val="1B2A4A"', 'val="2563EB"')
                             )
            repl[hd["s"]] = re.sub(r'sz="\d+"', f'sz="{hsz}"', repl[hd["s"]])
            repl[hd["s"]] = re.sub(r'anchor="\w+"', 'anchor="t"', repl[hd["s"]], count=1)
            s2 = set_box(sb["s"], 94, sy, W, round(sH))
            s2 = re.sub(r'sz="\d+"', 'sz="1300"', s2)
            repl[sb["s"]] = re.sub(r'anchor="\w+"', 'anchor="t"', s2, count=1)
            max_id += 1; add += rect(max_id, round(94+W/2-480), dy, 960, 2, "DDE2EA")  # 가운데 960px

    for a, b in repl.items():
        tree = tree.replace(a, b, 1)
    x = x[:start] + tree + add + x[end:]
    for a, b in COLOR_MAP:
        x = x.replace(f'val="{a}"', f'val="{b}"')
    # connectors to the back layer
    cx = re.findall(r'<p:cxnSp>.*?</p:cxnSp>', x, re.S)
    if cx:
        for c in cx:
            x = x.replace(c, '', 1)
        x = x.replace('</p:grpSpPr>', '</p:grpSpPr>' + ''.join(cx), 1)
    return x, note


def main(src, dst):
    zin = zipfile.ZipFile(src)
    zout = zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED)
    for item in zin.infolist():
        data = zin.read(item.filename)
        if re.fullmatch(r"ppt/slides/slide\d+\.xml", item.filename):
            xml, note = transform(data.decode("utf-8"))
            print(item.filename, note)
            data = xml.encode("utf-8")
        elif re.fullmatch(r"ppt/charts/chart\d+\.xml", item.filename):
            xml = data.decode("utf-8")
            for a, b in COLOR_MAP:
                xml = xml.replace(f'val="{a}"', f'val="{b}"')
            data = xml.encode("utf-8")
        zout.writestr(item, data)
    zout.close()


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
