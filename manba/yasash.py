"""Darslar matnidan (a1.txt … b2.txt, mavzular.txt) dastur ma'lumotlari va ovozlarini yasaydi.

  python yasash.py --tekshir   faqat matnni tekshirish
  python yasash.py             ../data/kurs.json va ../audio/*.mp3 ni yasash

Ovoz bo'laklari _kesh papkasida saqlanadi, shuning uchun qayta ishga tushirish tez.
"""
import asyncio, hashlib, json, re, sys
from pathlib import Path

BU = Path(__file__).resolve().parent
ILDIZ = BU.parent
KESH = BU / "_kesh"
UZ, ENA, ENB = "uz-UZ-MadinaNeural", "en-US-AvaNeural", "en-US-AndrewNeural"
KADR, MS = 144, 24            # 48 kbit/s, 24 kHz mono: har kadr 144 bayt = 24 ms
JIM = bytes([0xFF, 0xF3, 0x64, 0xC4]) + bytes(140)
DARAJA = {"a1": "A1", "a2": "A2", "b1": "B1", "b2": "B2"}
xatolar = []


def uz(s):
    """O'zbekcha tinish: o' g' → oʻ gʻ, qolgan ' → ʼ (inglizcha *...* ichiga tegilmaydi)."""
    out = []
    for i, q in enumerate(s.split("*")):
        if i % 2 == 0:
            q = re.sub(r"([oOgG])['’](?!clock)", r"\1ʻ", q)
            q = re.sub(r"(?<=\w)['’](?=\w)", "ʼ", q)
        out.append(q)
    return "*".join(out)


def aralash(s):
    """Savol matni ikki tilli bo'lishi mumkin: faqat o' va g' ni almashtiramiz."""
    return re.sub(r"([oOgG])['’](?!clock)(?=[a-z\s]|$)", r"\1ʻ", s)


def juft(s, qayer):
    if " = " not in s:
        xatolar.append(f"{qayer}: ' = ' yo'q: {s}")
        return s, ""
    a, b = s.split(" = ", 1)
    return a.strip(), b.strip()


def savol(s, qayer):
    bosh, izoh = s.rsplit(" = ", 1)
    q = [x.strip() for x in bosh.split(" ; ")]
    t = [i for i, v in enumerate(q[1:]) if v.startswith("+")]
    if len(t) != 1:
        xatolar.append(f"{qayer}: to'g'ri javob {len(t)} ta: {s}")
        t = [0]
    return {"q": aralash(q[0]), "v": [aralash(v.lstrip("+")) for v in q[1:]], "t": t[0], "i": uz(izoh)}


def oqi():
    darslar = []
    for f, dar in DARAJA.items():
        d = None
        for n, qator in enumerate((BU / f"{f}.txt").read_text("utf-8").splitlines(), 1):
            if not qator.strip():
                continue
            k, s, qayer = qator[0], qator[2:].strip(), f"{f}.txt:{n}"
            if k == "@":
                no, en, nom = [x.strip() for x in s.split(" | ")]
                d = {"n": int(no), "dar": dar, "en": en, "uz": uz(nom), "w": [], "p": [], "e": [], "d": [], "s": [], "c": [], "q": []}
                darslar.append(d)
            elif k == "~":
                d["maqsad"] = uz(s)
            elif k == "w":
                for w in s.split("; "):
                    a, b = w.split("=", 1)
                    b, _, em = b.partition("|")
                    d["w"].append([a.strip(), uz(b.strip()), em.strip()])
            elif k == "G":
                d["g"] = uz(s)
            elif k == "p":
                if s.count("*") % 2:
                    xatolar.append(f"{qayer}: * juft emas")
                d["p"].append({"t": uz(s), "b": []})
            elif k == "f":
                d["p"][-1]["b"].append({"f": [aralash(x.strip()) for x in s.split(" | ")]})
            elif k == "x":
                a, b = juft(s, qayer)
                d["p"][-1]["b"].append({"x": a, "u": uz(b)})
            elif k == "e":
                a, b = juft(s, qayer)
                if " > " not in a:
                    xatolar.append(f"{qayer}: ' > ' yo'q")
                x, t = a.split(" > ")
                d["e"].append({"x": x.strip(), "t": t.strip(), "i": uz(b)})
            elif k == "d":
                a, b = juft(s, qayer)
                d["d"].append({"k": a[0], "en": a[2:].strip(), "uz": uz(b)})
            elif k == "s":
                a, b = juft(s, qayer)
                m = re.search(r"\{(.+?)\}", a)
                if not m:
                    xatolar.append(f"{qayer}: {{}} yo'q")
                d["s"].append({"en": re.sub(r"[{}]", "", a), "uz": uz(b), "g": m.group(1) if m else ""})
            elif k == "t":
                d["t"] = s
            elif k in "cq":
                d[k].append(savol(s, qayer))
            else:
                xatolar.append(f"{qayer}: noma'lum qator {k}")
    mavzu = []
    for n, q in enumerate((BU / "mavzular.txt").read_text("utf-8").splitlines(), 1):
        if q.startswith("#"):
            nom, em, dar = [x.strip() for x in q[1:].split("|")]
            mavzu.append({"id": len(mavzu) + 1, "nom": uz(nom), "em": em, "dar": dar, "w": []})
        elif q.strip():
            for w in q.split("; "):
                if "=" not in w:
                    xatolar.append(f"mavzular.txt:{n}: {w}")
                    continue
                a, b = w.split("=", 1)
                mavzu[-1]["w"].append([a.strip(), uz(b.strip()), ""])
    return darslar, mavzu


# ---------------------------------------------------------------- ovoz
yarim = asyncio.Semaphore(7)
xotira = {}


def kalit(v, t, r):
    return hashlib.sha1(f"{v}|{r}|{t}".encode()).hexdigest()[:20]


async def ovoz(v, t, r="+0%"):
    import edge_tts
    f = KESH / (kalit(v, t, r) + ".mp3")
    if f.exists():
        return
    async with yarim:
        for urinish in range(6):
            try:
                b, oxir = bytearray(), 0
                async for c in edge_tts.Communicate(t, v, rate=r, boundary="WordBoundary").stream():
                    if c["type"] == "audio":
                        b += c["data"]
                    elif c["type"] == "WordBoundary":
                        oxir = max(oxir, (c["offset"] + c["duration"]) / 1e4)
                if not b:
                    raise RuntimeError("bo'sh ovoz")
                if b[0] != 0xFF or len(b) % KADR:
                    raise RuntimeError(f"kutilmagan mp3 shakli {b[:4].hex()} {len(b)}")
                if oxir:
                    b = b[: (int((oxir + 170) / MS) + 1) * KADR]
                vaq = f.with_suffix(".tmp")
                vaq.write_bytes(b)
                vaq.replace(f)
                return
            except Exception as x:
                if urinish == 5:
                    raise RuntimeError(f"{v}: {t!r}: {x}")
                await asyncio.sleep(1.5 * 2 ** urinish)


def ol(v, t, r="+0%"):
    k = kalit(v, t, r)
    if k not in xotira:
        xotira[k] = (KESH / (k + ".mp3")).read_bytes()
    return xotira[k]


def uz_oqish(s):
    s = re.sub(r"\([^)]*\)", "", s)
    s = s.replace("→", ",").replace("…", ".").replace("/", ",")
    return re.sub(r"\s+", " ", s).strip()


def en_oqish(s):
    return re.sub(r"\s+", " ", re.sub(r"[()]", "", s).replace("→", ".").replace("..", ".").replace('."', '"')).strip()


def bolak(s):
    """Aralash matn → [(ovoz, matn)]"""
    out = []
    for i, q in enumerate(uz_oqish(s).split("*")):
        q = q.strip()
        if re.search(r"\w", q):
            out.append((ENA if i % 2 else UZ, q if i % 2 else q.lstrip(".,;: ")))
    return out


class Lenta:
    """Video darsning ovoz yo'li va vaqt belgilari."""
    def __init__(s, quruq):
        s.b, s.kadr, s.sahna, s.sub, s.kerak, s.quruq = [], 0, [], [], set(), quruq

    @property
    def vaqt(s):
        return round(s.kadr * MS / 1000, 2)

    def ayt(s, v, t, r="+0%", keyin=0.25):
        s.kerak.add((v, t, r))
        t0 = s.vaqt
        if not s.quruq:
            a = ol(v, t, r)
            s.b.append(a)
            s.kadr += len(a) // KADR
        s.jim(keyin)
        return t0

    def jim(s, sek):
        n = round(sek * 1000 / MS)
        s.b.append(JIM * n)
        s.kadr += n

    def yangi(s, k, **q):
        s.sahna.append({"t": s.vaqt, "k": k, **q})
        return s.sahna[-1]

    def subt(s, matn):
        s.sub.append([s.vaqt, matn])

    def aralash(s, matn, keyin=0.35):
        s.subt(matn)
        q = bolak(matn)
        for i, (v, t) in enumerate(q):
            s.ayt(v, t, "-8%" if v == ENA else "+0%", keyin if i == len(q) - 1 else 0.02)


def video(d, quruq):
    L = Lenta(quruq)
    L.yangi("bosh")
    L.jim(0.6)
    L.aralash(f"{d['n']}-dars. {d['uz']}.", 0.5)
    L.aralash(d["maqsad"], 0.7)
    L.yangi("bolim", nom="Yangi soʻzlar", bob=1)
    L.aralash("Avval yangi soʻzlar. Eshiting va ovoz chiqarib takrorlang.", 0.5)
    for i, (a, b, _) in enumerate(d["w"]):
        sh = L.yangi("soz", i=i, c=[])
        L.jim(0.15)
        L.subt(f"*{a}* — {b}")
        sh["c"].append(L.ayt(ENA, a, "-15%", 0.35))
        sh["c"].append(L.ayt(UZ, uz_oqish(b), "+0%", 0.3))
        sh["c"].append(L.ayt(ENB, a, "-10%", 1.1))
    L.yangi("bolim", nom=d["g"], bob=1)
    L.aralash("Endi grammatika. Diqqat bilan tinglang.", 0.5)
    for i, p in enumerate(d["p"]):
        sh = L.yangi("qoida", i=i, c=[])
        t0 = L.vaqt
        L.aralash(p["t"], 0.5)
        t1 = L.vaqt
        for b in p["b"]:
            if "f" in b:
                sh["c"].append(round(t0 + (t1 - t0) * 0.4, 2))
            else:
                L.subt(f"*{b['x']}* — {b['u']}")
                sh["c"].append(L.ayt(ENA if i % 2 == 0 else ENB, en_oqish(b["x"]), "-10%", 0.3))
                L.ayt(UZ, uz_oqish(b["u"]), "+4%", 0.55)
        L.jim(0.4)
    L.yangi("bolim", nom="Koʻp uchraydigan xatolar", bob=1)
    L.aralash("Endi eng koʻp uchraydigan xatolarni koʻramiz.", 0.4)
    for i, e in enumerate(d["e"]):
        sh = L.yangi("xato", i=i, c=[])
        sh["c"].append(L.vaqt)
        L.aralash("Bunday demang.", 0.9)
        L.subt(f"Toʻgʻrisi: *{e['t']}*")
        sh["c"].append(L.ayt(UZ, "Toʻgʻrisi shunday.", "+0%", 0.15))
        L.ayt(ENA, en_oqish(e["t"]), "-10%", 0.4)
        sh["c"].append(L.vaqt)
        L.aralash(e["i"], 0.8)
    L.yangi("bolim", nom="Suhbat", bob=1)
    L.aralash("Endi suhbatni tinglang.", 0.4)
    sh = L.yangi("suhbat", c=[])
    for g in d["d"]:
        L.subt(f"*{g['en']}* — {g['uz']}")
        sh["c"].append(L.ayt(ENA if g["k"] == "A" else ENB, g["en"], "-6%", 0.75))
    L.yangi("tamom")
    L.aralash("Barakalla! Endi mashqlarga oʻting. Xato qilishdan qoʻrqmang, birga toʻgʻrilaymiz.", 1.2)
    return L


def kliplar(d):
    """Darsning alohida ovozlari: {matn: (ovoz, tezlik)}"""
    k = {}
    for a, _, _ in d["w"]:
        k.setdefault(a, (ENA, "-10%"))
    for i, g in enumerate(d.get("d", [])):
        k.setdefault(g["en"], (ENA if g["k"] == "A" else ENB, "-4%"))
    for i, x in enumerate(d.get("s", [])):
        k.setdefault(x["en"], (ENB if i % 2 else ENA, "-6%"))
    for p in d.get("p", []):
        for b in p["b"]:
            if "x" in b:
                k.setdefault(b["x"], (ENA, "-8%"))
    for e in d.get("e", []):
        k.setdefault(e["t"], (ENB, "-8%"))
    if d.get("t"):
        k.setdefault(d["t"], (ENB if d["n"] % 2 else ENA, "-10%"))
    return k


def belgi(f):
    """Fayl o'zgarganda telefon eski nusxani ishlatmasligi uchun."""
    return hashlib.sha1(f.read_bytes()).hexdigest()[:8]


def sprayt(k, fayl):
    b, j = bytearray(), {}
    for t, (v, r) in k.items():
        a = ol(v, en_oqish(t), r)
        j[t] = [len(b) // KADR, len(a) // KADR]
        b += a
    fayl.write_bytes(b)
    return j


async def asosiy():
    darslar, mavzu = oqi()
    for d in darslar:
        for k, mn in dict(w=10, p=3, e=2, d=5, s=7, q=5).items():
            if len(d[k]) < mn and not (k == "e" and d["n"] == 1):
                xatolar.append(f"{d['n']}-dars: {k} kam ({len(d[k])})")
        if d["dar"] != "A1" and not d.get("t"):
            xatolar.append(f"{d['n']}-dars: matn yo'q")
    if [d["n"] for d in darslar] != list(range(1, 49)):
        xatolar.append("dars raqamlari ketma-ket emas")
    soz = {w[0].lower() for d in darslar for w in d["w"]} | {w[0].lower() for m in mavzu for w in m["w"]}
    print(f"{len(darslar)} dars, {len(mavzu)} mavzu, {len(soz)} xil so'z/ibora, "
          f"{sum(len(d['s']) for d in darslar)} gap, {sum(len(d['q']) + len(d['c']) for d in darslar)} test savoli")
    if xatolar:
        print("\n".join(xatolar))
        sys.exit(1)
    if "--tekshir" in sys.argv:
        return
    KESH.mkdir(exist_ok=True)
    (ILDIZ / "audio").mkdir(exist_ok=True)
    (ILDIZ / "data").mkdir(exist_ok=True)
    kerak = {}  # tartib saqlansin: avval 1-dars
    for d in darslar:
        kerak.update(dict.fromkeys(sorted(video(d, True).kerak)))
        kerak.update(dict.fromkeys((v, en_oqish(t), r) for t, (v, r) in kliplar(d).items()))
    for m in mavzu:
        kerak.update(dict.fromkeys((v, en_oqish(t), r) for t, (v, r) in kliplar(m).items()))
    yoq = [x for x in kerak if not (KESH / (kalit(*x) + ".mp3")).exists()]
    print(f"{len(kerak)} ovoz bo'lagi, {len(yoq)} tasi yangi", flush=True)
    if "--sinov" in sys.argv:  # ovozi tayyor bo'lmagan darslar ham chiqadi, lekin jim
        for x in yoq:
            xotira[kalit(*x)] = JIM * 10
        yoq = []
    for aylana in range(8):
        for i in range(0, len(yoq), 200):
            j = await asyncio.gather(*(ovoz(*x) for x in yoq[i:i + 200]), return_exceptions=True)
            x = [str(e) for e in j if isinstance(e, Exception)]
            print(f"  {min(i + 200, len(yoq))}/{len(yoq)}" + (f"  {len(x)} xato, masalan: {x[0][:150]}" if x else ""), flush=True)
            if len(x) > 20:
                await asyncio.sleep(45)
        yoq = [x for x in yoq if not (KESH / (kalit(*x) + ".mp3")).exists()]
        if not yoq:
            break
    if yoq:
        sys.exit(f"{len(yoq)} ta ovoz olinmadi, skriptni qayta ishga tushiring: {yoq[:3]}")
    for d in darslar:
        L = video(d, False)
        (ILDIZ / "audio" / f"v{d['n']:02}.mp3").write_bytes(b"".join(L.b))
        d["v"] = {"dav": L.vaqt, "sahna": L.sahna, "sub": L.sub}
        d["a"] = sprayt(kliplar(d), ILDIZ / "audio" / f"d{d['n']:02}.mp3")
        d["vv"], d["av"] = (belgi(ILDIZ / "audio" / f"{x}{d['n']:02}.mp3") for x in "vd")
    for m in mavzu:
        m["a"] = sprayt(kliplar(m), ILDIZ / "audio" / f"m{m['id']:02}.mp3")
        m["av"] = belgi(ILDIZ / "audio" / f"m{m['id']:02}.mp3")
    yt = BU / "youtube.json"
    if yt.exists():
        y = json.loads(yt.read_text("utf-8"))
        for d in darslar:
            if str(d["n"]) in y:
                d["yt"] = y[str(d["n"])]
    (ILDIZ / "data" / "kurs.json").write_text(json.dumps({"darslar": darslar, "mavzular": mavzu}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    jami = sum(f.stat().st_size for f in (ILDIZ / "audio").glob("*.mp3"))
    print(f"Video darslar jami {sum(d['v']['dav'] for d in darslar) / 60:.0f} daqiqa, ovoz {jami / 1e6:.0f} MB, "
          f"kurs.json {(ILDIZ / 'data' / 'kurs.json').stat().st_size / 1e3:.0f} KB")


asyncio.run(asosiy())
