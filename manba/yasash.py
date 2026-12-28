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
UZ, ENA, ENB = "gapiring-m1", "en-US-AvaNeural", "en-US-AndrewNeural"
UZE = "uz-UZ-MadinaNeural"      # 8-versiyagacha oʻzbekcha ovoz; endi faqat Gapiring natijasini solishtirish uchun
GBA, GBB = "en-GB-SoniaNeural", "en-GB-RyanNeural"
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


def gap_qosh(d, s, qayer):
    a, b = juft(s, qayer)
    m = re.search(r"\{(.+?)\}", a)
    if not m:
        xatolar.append(f"{qayer}: {{}} yo'q")
    d["s"].append({"en": re.sub(r"[{}]", "", a), "uz": uz(b), "g": m.group(1) if m else ""})


def variant_qosh(darslar):
    """variant1.txt, variant2.txt: har bir gapning boshqa to'g'ri tarjimalari (js/tekshir.js yoyadi)"""
    d = None
    for f in ("variant1.txt", "variant2.txt"):
        for n, q in enumerate((BU / f).read_text("utf-8").splitlines(), 1):
            if not q.strip() or q[0] == "#":
                continue
            if q[0] == "@":
                d = darslar[int(q[1:]) - 1]
                continue
            i, a = q.split(" ", 1)
            if q.count("{") != q.count("}") or int(i) >= len(d["s"]):
                xatolar.append(f"{f}:{n}: {q[:60]}")
                continue
            d["s"][int(i)]["v"] = a.strip()


def yangi_oqi():
    """Imtihon savollari, Grammatika plus, darajali matnlar."""
    imt, plus, matn = {}, [], []
    for n, q in enumerate((BU / "imtihon.txt").read_text("utf-8").splitlines(), 1):
        if q.startswith("@"):
            r = imt.setdefault(q[1:].strip(), [])
        elif q.strip():
            r.append(savol(q[2:], f"imtihon.txt:{n}"))
    for n, q in enumerate((BU / "plus.txt").read_text("utf-8").splitlines(), 1):
        if not q.strip():
            continue
        k, s, qayer = q[0], q[2:].strip(), f"plus.txt:{n}"
        if k == "@":
            dar, en, nom = [x.strip() for x in s.split(" | ")]
            d = {"id": len(plus) + 1, "dar": dar, "en": en, "uz": uz(nom), "p": [], "e": [], "s": [], "q": []}
            plus.append(d)
        elif k == "~":
            d["maqsad"] = uz(s)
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
            x, t = a.split(" > ")
            d["e"].append({"x": x.strip(), "t": t.strip(), "i": uz(b)})
        elif k == "s":
            gap_qosh(d, s, qayer)
        elif k == "q":
            d["q"].append(savol(s, qayer))
        else:
            xatolar.append(f"{qayer}: {k}")
    for n, q in enumerate((BU / "matnlar.txt").read_text("utf-8").splitlines(), 1):
        if not q.strip():
            continue
        k, s, qayer = q[0], q[2:].strip(), f"matnlar.txt:{n}"
        if k == "@":
            dar, en, nom = [x.strip() for x in s.split(" | ")]
            matn.append({"id": len(matn) + 1, "dar": dar, "en": en, "uz": uz(nom), "t": [], "q": []})
        elif k == "t":
            matn[-1]["t"].append(s)
        elif k == "q":
            matn[-1]["q"].append(savol(s, qayer))
        else:
            xatolar.append(f"{qayer}: {k}")
    return imt, plus, matn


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
                gap_qosh(d, s, qayer)
            elif k == "t":
                d["t"] = s
            elif k in "cq":
                d[k].append(savol(s, qayer))
            else:
                xatolar.append(f"{qayer}: noma'lum qator {k}")
    d = None
    for n, q in enumerate((BU / "qosh_gap.txt").read_text("utf-8").splitlines(), 1):
        if q.startswith("@"):
            d = darslar[int(q[1:]) - 1]
        elif q.strip():
            gap_qosh(d, q[2:].strip(), f"qosh_gap.txt:{n}")
    for d in darslar:
        j = [x["en"] for x in d["s"]]
        for x in {x for x in j if j.count(x) > 1}:
            xatolar.append(f"{d['n']}-dars: gap takror: {x}")
    variant_qosh(darslar)
    asosiy = {}
    for f in sorted((BU / "lugat").glob("asosiy*.txt"), key=lambda x: int(re.search(r"\d+", x.stem)[0])):
        for x in f.read_text("utf-8").replace("\n", ";").split(";"):
            if "=" in x and x.strip()[0] != "!":
                a, b = x.split("=", 1)
                asosiy[a.strip()] = b.strip()
    mavzu, bor = [], {w[0].lower() for d in darslar for w in d["w"]}
    for n, q in enumerate(((BU / "mavzular.txt").read_text("utf-8") + "\n" + (BU / "mavzular2.txt").read_text("utf-8") + "\n" + (BU / "mavzular3.txt").read_text("utf-8") + "\n" + (BU / "mavzular4.txt").read_text("utf-8")).splitlines(), 1):
        if q.startswith("#"):
            nom, em, dar = [x.strip() for x in q[1:].split("|")]
            mavzu.append({"id": len(mavzu) + 1, "nom": uz(nom), "em": em, "dar": dar, "w": []})
        elif q.strip():
            for w in q.split("; "):
                if "=" not in w and w.strip().lower() in bor:
                    continue
                if "=" not in w and w.strip() in asosiy:  # mavzular3.txt: tarjima lug'atdan olinadi
                    w = f"{w}={asosiy[w.strip()]}"
                if "=" not in w:
                    xatolar.append(f"mavzular.txt:{n}: {w}")
                    continue
                a, b = w.split("=", 1)
                if a.strip().lower() in bor:
                    continue
                bor.add(a.strip().lower())
                mavzu[-1]["w"].append([a.strip(), uz(b.strip()), ""])
    return darslar, mavzu


ODAM = re.compile("[\U0001F600-\U0001F64F\U0001F910-\U0001F92F\U0001F970-\U0001F97A\U0001F44F\U0001F466-\U0001F478\U0001F575\U0001F590\U0001F6B6\U0001F3C3\U0001F463\U0001F465\U0001F442\U0001F443\U0001F91D\U0001FAF6]")


def belgi_toza(em):
    """Odam va yuz belgilari chizilmaydi: o'rniga suhbat belgisi."""
    return "💬" if ODAM.search(em) else em


def qoshimcha_oqi():
    """Hikoyalar, savol-javob, talaffuz, vaziyatlar."""
    hik, sav, tal, vaz = [], [], [], []
    for f in ("hikoya1.txt", "hikoya2.txt"):
        for n, q in enumerate((BU / f).read_text("utf-8").splitlines(), 1):
            if not q.strip():
                continue
            k, s, qayer = q[0], q[2:].strip(), f"{f}:{n}"
            if k == "@":
                no, en, nom = [x.strip() for x in s.split(" | ")]
                hik.append({"n": int(no), "en": en, "uz": uz(nom), "g": [], "c": []})
            elif k == "g":
                em, s = s.split(" ", 1)
                a, b = juft(s, qayer)
                hik[-1]["g"].append([a, uz(b), belgi_toza(em)])
            elif k == "c":
                hik[-1]["c"].append(savol(s, qayer))
            else:
                xatolar.append(f"{qayer}: {k}")
    for n, q in enumerate((BU / "savollar.txt").read_text("utf-8").splitlines(), 1):
        if q.startswith("@"):
            sav.append({"n": int(q[1:]), "s": []})
        elif q.strip():
            a, b = q.split(" | ")
            sav[-1]["s"].append([*(x if i % 2 == 0 else uz(x) for i, x in enumerate(juft(a, f"savollar:{n}") + juft(b, f"savollar:{n}")))])
    for q in (BU / "talaffuz.txt").read_text("utf-8").splitlines():
        if q.startswith("#"):
            nom, t = q[1:].split(" | ", 1)
            tal.append({"id": len(tal) + 1, "nom": uz(nom.strip()), "t": uz(t.strip()), "j": [], "g": []})
        elif q.startswith("j "):
            tal[-1]["j"] = [x.split() for x in q[2:].split("; ")]
            if any(len(x) != 2 for x in tal[-1]["j"]):
                xatolar.append("talaffuz: " + q)
        elif q.startswith("g "):
            a, b = juft(q[2:], "talaffuz")
            tal[-1]["g"].append([a, uz(b)])
    for q in (BU / "vaziyat.txt").read_text("utf-8").splitlines():
        if q.startswith("#"):
            nom, ai = q[1:].split(" | ", 1)
            vaz.append({"id": len(vaz) + 1, "nom": uz(nom.strip()), "ai": ai.strip(), "g": []})
        elif q.strip():
            vaz[-1]["g"] = [[a, uz(b)] for a, b in (juft(x, "vaziyat") for x in q.split(" | "))]
    for nom, r in (("hikoya", hik), ("savollar", sav)):
        if [x["n"] for x in r] != list(range(1, 49)):
            xatolar.append(nom + ": raqamlar ketma-ket emas")
    return hik, sav, tal, vaz


def diktor(n):
    """Angliyadagi qismlarda britan talaffuzi."""
    return ((GBA, GBB) if 30 <= n <= 40 or n in (46, 47) else (ENA, ENB))[n % 2]


def film(x, quruq):
    """Hikoya filmi: 1) tarjimasi bilan, 2) ortidan takrorlash."""
    L, v = Lenta(quruq), diktor(x["n"])
    tez = "-22%" if x["n"] <= 7 else "-14%" if x["n"] <= 24 else "-8%"
    L.yangi("bosh")
    L.jim(0.5)
    L.ayt(v, x["en"], "-10%", 0.3)
    L.aralash(f"{x['n']}-qism. {x['uz']}" + ("" if x["uz"][-1] in "?!" else "."), 0.6)
    L.yangi("bolim", nom="Hikoya", bob=1)
    L.aralash("Tinglang va tushunishga harakat qiling.", 0.4)
    for i, (a, b, _) in enumerate(x["g"]):
        sh = L.yangi("gap", i=i, c=[])
        sh["c"].append(L.ayt(v, en_oqish(a), tez, 0.35))
        sh["c"].append(L.oqi(b, 0.45))
    L.yangi("bolim", nom="Ortidan takrorlang", bob=1)
    L.aralash("Endi har gapdan keyin ovoz chiqarib takrorlang. Ohangini ham takrorlang.", 0.4)
    for i, (a, _, _) in enumerate(x["g"]):
        sh = L.yangi("soya", i=i, c=[])
        t0 = L.vaqt
        sh["c"].append(L.ayt(v, en_oqish(a), tez, 0.1))
        sh["c"].append(L.vaqt)
        L.jim(round((L.vaqt - t0) * 1.25 + 0.7, 1))
    L.yangi("bolim", nom="Toʻliq tinglash", bob=1)
    L.aralash("Oxirgi marta, tarjimasiz tinglang.", 0.4)
    for i, (a, _, _) in enumerate(x["g"]):
        L.yangi("tinch", i=i, c=[L.vaqt])
        L.ayt(v, en_oqish(a), tez, 0.4)
    L.yangi("tamom")
    L.aralash("Barakalla! Endi hikoyani oʻz soʻzlaringiz bilan aytib bering.", 1)
    return L


def qosh_klip(tur, x):
    if tur == "p":
        k = {}
        for p in x["p"]:
            for b in p["b"]:
                if "x" in b:
                    k.setdefault(b["x"], (ENA, "-8%"))
        for e in x["e"]:
            k.setdefault(e["t"], (ENB, "-8%"))
        for i, g in enumerate(x["s"]):
            k.setdefault(g["en"], (ENB if i % 2 else ENA, "-6%"))
        return k
    if tur == "r":
        v = (ENA, GBB, ENB, GBA)[x["id"] % 4]
        return {p: (v, "-14%" if x["dar"] == "A2" else "-8%" if x["dar"] == "B1" else "-3%") for p in x["t"]}
    if tur == "h":
        return {g[0]: (diktor(x["n"]), "-22%" if x["n"] <= 7 else "-14%" if x["n"] <= 24 else "-8%") for g in x["g"]}
    if tur == "q":
        k = {}
        for s in x["s"]:
            k.setdefault(s[0], (ENA, "-8%"))
            k.setdefault(s[2], (ENB, "-6%"))
        return k
    if tur == "t":
        return {**{w: (ENA, "-10%") for j in x["j"] for w in j}, **{g[0]: (ENB, "-6%") for g in x["g"]}}
    return {g[0]: (ENA if i % 2 else ENB, "-6%") for i, g in enumerate(x["g"])}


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
    if v == UZ:
        raise RuntimeError(f"Gapiring ovozi yoʻq (manba/gapiring.py ni ishga tushiring): {t!r}")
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
    return re.sub(r"\s+", " ", re.sub(r"[()]", "", s).replace("→", ".").replace("…", ".").replace("..", ".").replace('."', '"')).strip()


# Sarlavha va maqsadda belgilanmagan inglizcha soʻzlar: videoda ularni ingliz ovozi aytadi
INGL = [("a va an artiklini", "*a* va *an* artiklini"), ("some, any va would like ni", "*some*, *any* va *would like* ni"),
        ("me, him, them kabi", "*me*, *him*, *them* kabi"), ("was va were", "*was* va *were*"), ("Rejalar: going to", "Rejalar: *going to*"),
        ("Kelasi zamon: will", "Kelasi zamon: *will*"), ("Gerund va infinitive", "*Gerund* va *infinitive*"), ("-ing yoki to kelishini", "*ing* yoki *to* kelishini")]
# Qoʻshimcha va harflar: ingliz ovozi harflab aytadi
HARFLAB = dict(ed="E, D.", es="E, S.", ies="I, E, S.", er="E, R.", est="E, S, T.", th="T, H.", s="S.", y="Y.", w="W.", v="V.")


def ingl(s):
    for a, b in INGL:
        s = s.replace(a, b)
    return s


def bolak(s):
    """Aralash matn → [(ovoz, matn)]"""
    out = []
    for i, q in enumerate(uz_oqish(s).split("*")):
        q = q.strip()
        if re.search(r"\w", q):
            out.append((ENA, HARFLAB.get(q, q)) if i % 2 else (UZ, q.lstrip(".,;: ")))
    return out


class Lenta:
    """Video darsning ovoz yo'li va vaqt belgilari."""
    def __init__(s, quruq):
        s.b, s.kadr, s.sahna, s.sub, s.kerak, s.quruq = [], 0, [], [], set(), quruq
        s.uz = {}               # oʻzbekcha boʻlaklar: {matn: inglizcha soʻz aralashganmi}

    @property
    def vaqt(s):
        return round(s.kadr * MS / 1000, 2)

    def ayt(s, v, t, r="+0%", keyin=0.25, gap=None):
        """gap: (aralash gap, boʻlak raqami) — Gapiring gapni butun oʻqigan, shu boʻlagi kesib olingan."""
        if v == UZ:
            r = "+0%"
            s.uz[gap[0] if gap else t] = bool(gap)
            t = f"{uz_oqish(gap[0])}#{gap[1]}" if gap else t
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
        return s.oqi(matn, keyin)

    def oqi(s, matn, keyin):
        t0, q = s.vaqt, bolak(matn)
        for i, (v, t) in enumerate(q):
            s.ayt(v, t, "-8%" if v == ENA else "+0%", keyin if i == len(q) - 1 else 0.02, (matn, i) if len(q) > 1 else None)
        return t0


def video(d, quruq):
    L = Lenta(quruq)
    L.yangi("bosh")
    L.jim(0.6)
    L.aralash(ingl(f"{d['n']}-dars. {d['uz']}" + ("" if d["uz"][-1] in "?!" else ".")), 0.5)
    L.aralash(ingl(d["maqsad"]), 0.7)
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
    hik, sav, tal, vaz = qoshimcha_oqi()
    imt, plus, matn = yangi_oqi()
    qosh = [("h", hik, "n"), ("q", sav, "n"), ("t", tal, "id"), ("z", vaz, "id"), ("p", plus, "id"), ("r", matn, "id")]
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
    print(f"{len(hik)} hikoya ({sum(len(x['g']) for x in hik)} gap), {sum(len(x['s']) for x in sav)} savol-javob, {len(tal)} talaffuz darsi, {len(vaz)} vaziyat")
    print(f"imtihon savollari {sum(map(len, imt.values()))}, Grammatika plus {len(plus)}, matn {len(matn)} ({sum(len(p.split()) for m in matn for p in m['t'])} so'z)")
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
    for x in hik:
        kerak.update(dict.fromkeys(sorted(film(x, True).kerak)))
    for tur, r, _ in qosh:
        for x in r:
            kerak.update(dict.fromkeys((v, en_oqish(t), s) for t, (v, s) in qosh_klip(tur, x).items()))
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
    for x in hik:
        L = film(x, False)
        f = ILDIZ / "audio" / f"f{x['n']:02}.mp3"
        f.write_bytes(b"".join(L.b))
        x["v"], x["vv"] = {"dav": L.vaqt, "sahna": L.sahna, "sub": []}, belgi(f)
    for tur, r, kal in qosh:
        for x in r:
            f = ILDIZ / "audio" / f"{tur}{x[kal]:02}.mp3"
            x["a"], x["av"] = sprayt(qosh_klip(tur, x), f), belgi(f)
    yt = BU / "youtube.json"
    if yt.exists():
        y = json.loads(yt.read_text("utf-8"))
        for d in darslar:
            if str(d["n"]) in y:
                d["yt"] = y[str(d["n"])]
    (ILDIZ / "data" / "kurs.json").write_text(json.dumps({"darslar": darslar, "mavzular": mavzu, "hikoyalar": hik, "savollar": sav, "talaffuz": tal, "vaziyatlar": vaz, "imtihon": imt, "plus": plus, "matnlar": matn}, ensure_ascii=False, separators=(",", ":")), "utf-8")
    jami = sum(f.stat().st_size for f in (ILDIZ / "audio").glob("*.mp3"))
    print(f"Video darslar jami {sum(d['v']['dav'] for d in darslar) / 60:.0f} daqiqa, ovoz {jami / 1e6:.0f} MB, "
          f"kurs.json {(ILDIZ / 'data' / 'kurs.json').stat().st_size / 1e3:.0f} KB")


if __name__ == "__main__":
    asyncio.run(asosiy())
