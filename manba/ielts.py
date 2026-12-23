"""IELTS bo'limi: manba/ielts/*.txt -> data/ielts.json + audio/i*.mp3
   python -X utf8 manba/ielts.py --tekshir   faqat tekshiradi
   python -X utf8 manba/ielts.py             ovozlarni ham yozadi"""
import asyncio, json, re, sys
from pathlib import Path
import yasash as Y
from yasash import uz, juft, savol, en_oqish, ovoz, ol, kalit, belgi, sprayt, JIM, MS, KESH, ILDIZ, xatolar

BU = Path(__file__).parent / "ielts"
DIK = "en-US-ChristopherNeural"
SOAT = {1: "one", 2: "two", 3: "three", 4: "four"}
HARF = "ABCDEFGHIJ"


def qator(nom):
    for n, q in enumerate((BU / nom).read_text("utf-8").splitlines(), 1):
        if q.strip():
            yield n, q.rstrip(), f"{nom}:{n}"


def xato(s):
    xatolar.append(s)


def izohli(s, bel, qayer):
    a, _, b = s.partition(bel)
    if not b.strip():
        xato(f"{qayer}: izoh yo'q")
    return a.strip(), uz(b.strip())


def test_oqi(nom, tur):
    """Listening yoki Reading: qismlar ro'yxati, savollar 1–40 raqamlanadi."""
    R, raqam, matn, blok, d = [], 1, "", None, None
    for n, q, qayer in qator(nom):
        k, s = q[0], q[2:].strip()
        if q.startswith("@ "):
            en = s.split(" | ")[1]
            d = {"n": len(R) + 1, "nom": en, "m": [], "b": []}
            if tur == "L":
                d["ov"] = {}
            R.append(d)
        elif tur == "L" and k == "v" and q[1] == " ":
            a, b = s.split()
            d["ov"][a] = b
        elif tur == "L" and k == "i" and q[1] == " ":
            d["kir"] = s
        elif tur == "L" and re.match(r"[A-Z]: ", q):
            if k not in d["ov"]:
                xato(f"{qayer}: {k} ovozi yo'q")
            d["m"].append([k, q[3:].strip()])
        elif k == "%":
            d["m"].append(["%", s])
        elif tur == "R" and k == "t" and q[1] == " ":
            d["kir"] = s
        elif tur == "R" and k in "PH" + HARF and q[1] == " ":
            d["m"].append([k, s])
        elif k == "?":
            t, y = [x.strip() for x in s.split(" | ", 1)]
            blok = {"tur": t, "y": y, "q": []}
            if t in ("match", "map", "head", "info", "box"):
                blok["o"] = []
            d["b"].append(blok)
        elif k == "m":
            blok["m"] = s
        elif k == "o":
            blok["o"].append(s)
        elif k == "h":
            blok["q"].append({"h": s})
        elif k == "b":
            a, iz = izohli(s, " = ", qayer)
            g = []
            for x in re.findall(r"\{(.+?)\}", a):
                g.append({"n": raqam, "j": x.split("/")})
                raqam += 1
            if not g:
                xato(f"{qayer}: bo'sh joy yo'q")
            i = iter(g)
            blok["q"].append({"l": re.sub(r"\{.+?\}", lambda _: "{%d}" % next(i)["n"], a), "g": g, "i": iz})
        elif k == "q":
            if blok["tur"] in ("mc", "two"):
                a, iz = izohli(s, " = ", qayer)
                x = [y.strip() for y in a.split(" ; ")]
                j = [HARF[i] for i, y in enumerate(x[1:]) if y.startswith("+")]
                son = 2 if blok["tur"] == "two" else 1
                if len(j) != son or len(x) < 4:
                    xato(f"{qayer}: to'g'ri variant soni {len(j)}")
                blok["q"].append({"n": raqam, "s": x[0], "v": [y.lstrip("+") for y in x[1:]], "j": j, "i": iz})
                raqam += son
            else:
                a, iz = izohli(s, " | ", qayer)
                a, _, j = a.rpartition(" = ")
                j = j.strip()
                ruxsat = {"tf": ["T", "F", "NG"], "yn": ["Y", "N", "NG"]}.get(blok["tur"]) or list(HARF[: 8 if blok["tur"] == "map" else len(blok["o"])])
                if j not in ruxsat:
                    xato(f"{qayer}: javob {j!r}")
                blok["q"].append({"n": raqam, "s": a.strip(), "j": [j], "i": iz})
                raqam += 1
        else:
            xato(f"{qayer}: {q[:40]}")
    if raqam != 41:
        xato(f"{nom}: {raqam - 1} ta savol (40 kerak)")
    for d in R:  # yoziladigan javob matnda bormi, so'z chegarasi to'g'rimi
        t = " ".join(x[1] for x in d["m"]).lower().replace("’", "'")
        for b in d["b"]:
            if b["tur"] not in ("fill", "short"):
                continue
            ch = 1 if "ONE WORD" in b["y"] else 2
            for q in b["q"]:
                for g in q.get("g", []):
                    if not any(re.search(rf"\b{re.escape(j.lower())}\b", t) for j in g["j"]):
                        print(f"  diqqat {nom} {g['n']}: {g['j']} matnda yo'q")
                    if len([w for w in g["j"][0].split() if not re.search(r"\d", w)]) > ch:
                        xato(f"{nom} {g['n']}: so'z ko'p")
    return R


def yozish_oqi():
    R = []
    for n, q, qayer in qator("yozish.txt"):
        k, s = q[0], q[2:].strip()
        if k == "@":
            t, tur, nom = [x.strip() for x in s.split(" | ")]
            d = {"id": len(R) + 1, "t": t, "tur": tur, "nom": nom, "i": [], "n": []}
            R.append(d)
        elif k == "d":
            d["d"] = json.loads(s)
        elif k == "-":
            d.setdefault("b", []).append(s)
        elif k in "in":
            d[k].append(s)
        elif k == "s":
            d["s"] = s
        elif k == "r":
            d["r"] = uz(s)
        else:
            xato(f"{qayer}: {k}")
    return R


def gapirish_oqi():
    R = []
    for n, q, qayer in qator("gapirish.txt"):
        b = q.split(" ", 1)
        k, s = b[0], b[1].strip()
        if k == "@":
            en, u = s.split(" | ")
            d = {"id": len(R) + 1, "en": en, "uz": uz(u), "p1": [], "p3": [], "n1": {}, "n2": [], "n3": {}}
            R.append(d)
        elif k == "1":
            nom, r = s.split(" | ")
            d["p1"].append([nom, [x.strip() for x in r.split(" ; ")]])
        elif k == "2":
            a, r = s.split(" | ")
            d["p2"] = [a, [x.strip() for x in r.split(" ; ")]]
        elif k == "+":
            d["ox"] = s
        elif k == "3":
            d["p3"] = [x.strip() for x in s.split(" ; ")]
        elif k in ("n1", "n3"):
            a, j = s.split(" > ")
            if a not in ([x for _, r in d["p1"] for x in r] + d["p3"]):
                xato(f"{qayer}: savol topilmadi: {a}")
            d[k][a] = j
        elif k == "n2":
            d["n2"].append(s)
        else:
            xato(f"{qayer}: {k}")
    return R


def soz_oqi():
    R = []
    for n, q, qayer in qator("soz.txt"):
        if q[0] == "@":
            en, u = q[2:].split(" | ")
            R.append({"id": len(R) + 1, "en": en, "uz": uz(u), "w": []})
        else:
            a, m = q.split(" | ")
            e, u = juft(a, qayer)
            R[-1]["w"].append([e, uz(u), m.strip()])
    return R


def qoll_oqi():
    R = []
    for n, q, qayer in qator("qollanma.txt"):
        k, s = q[0], q[2:].strip()
        if q.count("*") % 2 and k != "-" or q.count("~~") % 2:
            xato(f"{qayer}: * juft emas")
        if k == "@":
            bol, nom, iz = [x.strip() for x in s.split(" | ")]
            R.append({"id": len(R) + 1, "bol": bol, "nom": uz(nom), "iz": uz(iz), "b": [], "q": []})
        elif k == "q":
            R[-1]["q"].append(savol(s, qayer))
        elif k == "j":
            R[-1]["b"].append(["j", [uz(x.strip()) for x in s.split(" | ")]])
        elif k == "x":
            a, b = juft(s, qayer)
            R[-1]["b"].append(["x", a, uz(b)])
        elif k in "ph-+!":
            R[-1]["b"].append([k, uz(s)])
        else:
            xato(f"{qayer}: {k}")
    return R


def qism_reja(d):
    """Bitta Listening qismi: [(ovoz, matn, tezlik)] yoki jimlik soniyasi; matn qatori raqami bilan."""
    a = (d["n"] - 1) * 10 + 1
    bo = [i for i, x in enumerate(d["m"]) if x[0] == "%"]
    ikki = d["m"][bo[0]][1].split("-") if bo and d["n"] < 4 else None
    oxir = int(ikki[0]) - 1 if ikki else a + 9
    tez = "-8%" if d["n"] == 1 else "-5%" if d["n"] < 4 else "-3%"
    R = [(None, DIK, f"Part {SOAT[d['n']]}. {d['kir']}"), 1, (None, DIK, f"First, you have some time to look at questions {a} to {oxir}."), 30 if ikki else 45,
         (None, DIK, f"Now listen carefully, and answer questions {a} to {oxir}."), 1.5]
    for i, (k, t) in enumerate(d["m"]):
        if k == "%":
            if ikki:
                R += [1.5, (None, DIK, f"Before you hear the rest, you have some time to look at questions {ikki[0]} to {ikki[1]}."), 30,
                      (None, DIK, f"Now listen, and answer questions {ikki[0]} to {ikki[1]}."), 1.5]
            else:
                R.append(1.5)
        else:
            R += [(i, d["ov"][k], t), .45 if len(d["ov"]) > 1 else .8]
    R += [1.5, (None, DIK, f"That is the end of part {SOAT[d['n']]}. You now have some time to check your answers."), 30]
    return [(x[0], x[1], en_oqish(x[2]), tez if x[0] is not None else "-6%") if isinstance(x, tuple) else x for x in R]


async def asosiy():
    testlar = [{"id": n, "L": test_oqi(f"t{n}_listening.txt", "L"), "R": test_oqi(f"t{n}_reading.txt", "R")} for n in range(1, 1 + len(list(BU.glob("t*_reading.txt"))))]
    gt = test_oqi("gt_reading.txt", "R")
    yoz, gap, soz, dars = yozish_oqi(), gapirish_oqi(), soz_oqi(), qoll_oqi()
    klip = {}  # id -> {matn: (ovoz, tezlik)}
    for g in gap:
        v = [Y.GBA, "en-AU-WilliamNeural", "en-GB-ThomasNeural", "en-US-AvaNeural"][g["id"] % 4]
        nv = Y.ENB if v == Y.GBA or v == "en-US-AvaNeural" else Y.ENA
        k = klip[f"is{g['id']:02}"] = {}
        for x in [y for _, r in g["p1"] for y in r] + [g["p2"][0], g["ox"]] + g["p3"]:
            k[x] = (v, "-6%")
        for x in [*g["n1"].values(), *g["n2"], *g["n3"].values()]:
            k[x] = (nv, "-4%")
    for s in soz:
        k = klip[f"iw{s['id']:02}"] = {}
        for i, (e, _, m) in enumerate(s["w"]):
            k[e] = (Y.GBA if i % 2 else Y.GBB, "-10%")
            k[m] = (Y.GBA if i % 2 else Y.GBB, "-6%")
    for d in dars:
        x = [b[1] for b in d["b"] if b[0] == "x"]
        if x:
            klip[f"ix{d['id']:02}"] = {t: (Y.GBB if i % 2 else Y.GBA, "-8%") for i, t in enumerate(x)}
    for t in testlar:
        for tur in "LR":
            for d in t[tur]:
                print(f"test {t['id']} {tur}{d['n']}: {sum(len(x[1].split()) for x in d['m'] if x[0] not in 'H%')} so'z", end="; ")
        print()
    print("GT:", [sum(len(x[1].split()) for x in d["m"]) for d in gt], "so'z")
    hr = {}
    for R in [t[k] for t in testlar for k in "LR"] + [gt]:
        for d in R:
            for b in d["b"]:
                if b["tur"] in ("mc", "two", "tf", "yn"):
                    for q in b["q"]:
                        for j in q["j"]:
                            hr[(b["tur"], j)] = hr.get((b["tur"], j), 0) + 1
    print("javoblar taqsimoti:", {f"{a}:{b}": n for (a, b), n in sorted(hr.items())})
    print(f"{len(dars)} dars ({sum(len(d['q']) for d in dars)} savol), {len(yoz)} yozma topshiriq, {len(gap)} speaking to'plami, {sum(len(s['w']) for s in soz)} ibora")
    if xatolar:
        print("\n".join(xatolar))
        sys.exit(1)
    if "--tekshir" in sys.argv:
        return
    kerak = {}
    for t in testlar:
        for d in t["L"]:
            kerak.update(dict.fromkeys((x[1], x[2], x[3]) for x in qism_reja(d) if isinstance(x, tuple)))
    for k in klip.values():
        kerak.update(dict.fromkeys((v, en_oqish(m), r) for m, (v, r) in k.items()))
    yoq = [x for x in kerak if not (KESH / (kalit(*x) + ".mp3")).exists()]
    print(f"{len(kerak)} ovoz bo'lagi, {len(yoq)} tasi yangi", flush=True)
    if "--sinov" in sys.argv:
        for x in yoq:
            Y.xotira[kalit(*x)] = JIM * 10
        yoq = []
    for _ in range(8):
        for i in range(0, len(yoq), 100):
            j = await asyncio.gather(*(ovoz(*x) for x in yoq[i:i + 100]), return_exceptions=True)
            x = [str(e) for e in j if isinstance(e, Exception)]
            print(f"  {min(i + 100, len(yoq))}/{len(yoq)}" + (f"  {len(x)} xato: {x[0][:120]}" if x else ""), flush=True)
        yoq = [x for x in yoq if not (KESH / (kalit(*x) + ".mp3")).exists()]
        if not yoq:
            break
    if yoq:
        sys.exit(f"{len(yoq)} ta ovoz olinmadi: {yoq[:3]}")
    A = ILDIZ / "audio"
    for t in testlar:
        for d in t["L"]:
            b, vaq = [], []
            kadr = 0
            for x in qism_reja(d):
                if isinstance(x, tuple):
                    if x[0] is not None:
                        vaq.append([x[0], round(kadr * MS / 1000, 1)])
                    c = ol(*x[1:])
                else:
                    c = JIM * int(x * 1000 / MS)
                b.append(c)
                kadr += len(c) // Y.KADR
            f = A / f"il{t['id']}{d['n']}.mp3"
            f.write_bytes(b"".join(b))
            d["dav"], d["vaq"], d["av"] = round(kadr * MS / 1000, 1), vaq, belgi(f)
            d["boshi"] = vaq[0][1]
    ov = {}
    for k, m in klip.items():
        f = A / f"{k}.mp3"
        ov[k] = {"a": sprayt(m, f), "av": belgi(f)}
    J = {"darslar": dars, "testlar": testlar, "gt": gt, "yozish": yoz, "gapirish": gap, "soz": soz, "ov": ov}
    f = ILDIZ / "data" / "ielts.json"
    f.write_text(json.dumps(J, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(f"ielts.json {f.stat().st_size / 1e3:.0f} KB; Listening: " + ", ".join(f"{sum(d['dav'] for d in t['L']) / 60:.0f} daqiqa" for t in testlar)
          + f"; ovoz {sum(x.stat().st_size for x in A.glob('i*.mp3')) / 1e6:.0f} MB")


if __name__ == "__main__":
    asyncio.run(asosiy())
