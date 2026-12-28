"""Video darslar va hikoya filmlarining o'zbekcha ovozi: Gapiring (m1).

  python -X utf8 manba/gapiring.py royxat            kerakli bo'laklar ro'yxati (_kesh/gap/ish.json)
  python -X utf8 manba/gapiring.py oqit 2            2-urug' bilan o'qitish (Gapiring muhitida, 3 ta jarayon)
  python -X utf8 manba/gapiring.py tekshir [marta]   kesib, nutq taniydigan dastur bilan baholash
  python -X utf8 manba/gapiring.py qayta 1           shubhali bo'laklarni boshqa urug' bilan qayta o'qitish; keyin yana tekshir
  python -X utf8 manba/gapiring.py tanla             har bo'lakning eng yaxshisini _kesh ga mp3 qilib qo'yish
Keyin odatdagidek: python -X utf8 manba/yasash.py

Qisqa so'z yakka o'qitilsa, oxiriga ma'nosiz tovush qo'shiladi. Shuning uchun bo'laklar ro'yxat qilib, orasiga pauza
qo'yib o'qitiladi va pauzalaridan kesiladi. Inglizcha so'zi bor gaplar butunligicha o'qitiladi (ohangi uzilmasin),
inglizcha joyi esa keyin ingliz ovoziga almashtiriladi.
Ovoz: Gapiring by Gapi (https://gapi.uz), an adaptation of Kyutai Pocket TTS, CC BY 4.0."""
import json
import os
import pickle
import re
import subprocess
import sys
import time
import wave
from pathlib import Path

BU = Path(__file__).resolve().parent
KESH = BU / "_kesh"
GAP = KESH / "gap"
JOY = KESH / "gapiring_joyi.txt"         # Gapiring o'rnatilgan papka shu faylda (yoki GAPIRING muhit o'zgaruvchisida) yoziladi
MODEL = Path(os.environ.get("GAPIRING") or (JOY.read_text("utf-8").strip() if JOY.exists() else "gapiring"))
SR = 24000
# Uslub: rasmiy yordamchi. "narrator/news" roʻyxatdagi soʻzlarni tashlab ketdi va ovoz balandligi gapdan gapga sakradi
# (153–235 Hz); bunisi bir tekis (126–144 Hz) va hamma soʻzni aytadi. Urugʻ → (roʻyxat va aralash gap, oddiy gap) sekinmi
SEKIN = {2: (True, False), 1: (True, False), 0: (False, False), 5: (True, False)}
OXIR = "Endi keyingisiga o'tamiz."      # oxirida shu gap turadi va kesib tashlanadi: buzilsa, shu buziladi

# Yozilishidan boshqacha aytiladigan joylar (faqat ovoz uchun)
AYTILISH = [
    ("Bu s ham emas, z ham emas", "Bu es ham emas, ze ham emas"),
    ("h oʻqilmaydi", "he harfi oʻqilmaydi"),
    ("keyin t, jaranglidan keyin d, t va d dan keyin", "keyin te, jaranglidan keyin de, te va de dan keyin"),
    ("ikkita l.", "ikkita el."),
    ("-chi?", "chi?"),
    ("agar ... -masa", "agar boʻlmasa"),
    ("avvallari -ardi", "avvallari qilardi"),
    ("paytida, -yotganda", "paytida, yotganda"),
    ("gacha, -ga kelib", "gacha, ga kelib"),
]


def aytilish(s):
    for a, b in AYTILISH:
        s = s.replace(a, b)
    s = re.sub(r"[ʻʼ‘’]", "'", s).replace('"', "")
    s = re.sub(r"\s+([.,!?])", r"\1", s).replace("?.", "?").replace("!.", "!").strip(" ,;:")
    s = s[:1].upper() + s[1:]
    return s if s[-1:] in ".!?" else s + "."


# ---------------------------------------------------------------- ro'yxat
def royxat():
    import yasash as Y
    darslar, hik = Y.oqi()[0], Y.qoshimcha_oqi()[0]
    yakka, aralash = {}, {}
    for nom, L in [(f"v{d['n']}", Y.video(d, True)) for d in darslar] + [(f"f{x['n']}", Y.film(x, True)) for x in hik]:
        for t, tur in L.uz.items():
            (aralash if tur else yakka).setdefault(t, []).append(nom)
    def madina(t):
        for r in ("+0%", "+4%", "+6%"):
            f = KESH / (Y.kalit(Y.UZE, t, r) + ".mp3")
            if f.exists():
                return f.name
    B = []
    for t in yakka:
        B.append(dict(id=t, matn=aytilish(t), ref=madina(t), joy=yakka[t]))
    for m in aralash:
        q = []
        for i, (v, t) in enumerate(Y.bolak(m)):
            if v == Y.UZ:
                q.append(dict(id=f"{Y.uz_oqish(m)}#{i}", xom=t, ref=madina(t)))
            else:
                q.append(dict(id=None, xom=t, ref=Y.kalit(v, t, "-8%") + ".mp3"))
        B.append(dict(id=None, q=q, joy=aralash[m]))
    GAP.mkdir(parents=True, exist_ok=True)
    (GAP / "ish.json").write_text(json.dumps(B, ensure_ascii=False, indent=0), "utf-8")
    print(len(yakka), "yakka,", len(aralash), "aralash; madinasi yo'q:", [b["id"] for b in B if b["id"] and not b["ref"]][:9])


# ---------------------------------------------------------------- o'qitish
def guruhlar(urug, joylar=None, faqat=None):
    """Bo'laklarni bir martada o'qiladigan guruhlarga yig'adi: [{matn, q: [(id yoki None, matn)], tur}].
    Har urug'da guruh boshqa joydan boshlanadi: bo'lak har safar boshqa qo'shnilar orasida turadi."""
    B = json.loads((GAP / "ish.json").read_text("utf-8"))
    B = [b for b in B if (not joylar or set(b["joy"]) & set(joylar))]
    if faqat is not None:
        B = [b for b in B if (b["id"] in faqat if b["id"] else any(q["id"] in faqat for q in b["q"]))]
    G = []

    sek = SEKIN.get(urug, (True, True))

    def yig(royxat, belgi, soni, orasi, sekin):
        r, uz = [], 0
        for x in royxat + [None]:
            if x is None or r and (uz + len(x[0]) > belgi or len(r) >= soni):
                if r:
                    G.append(dict(matn=orasi.join([y[0] for y in r] + [OXIR]), q=[z for y in r for z in y[1]] + [[None, OXIR]], sekin=sekin))
                r, uz = [], 0
            if x:
                r.append(x)
                uz += len(x[0]) + (8 if "[" in orasi else 1)

    def aylan(r):
        k = (urug * 3) % max(1, len(r))
        return r[k:] + r[:k]

    def ichki(m):
        return bool(re.search(r"[.!?] ", m))
    yakka = [(b["matn"], [[b["id"], b["matn"]]]) for b in B if b["id"]]
    qisqa = [x for x in yakka if len(x[0]) <= 24 and not ichki(x[0])]
    oddiy = [x for x in yakka if len(x[0]) > 24 and not ichki(x[0])]
    kop = [x for x in yakka if ichki(x[0])]
    yig(aylan(qisqa), 120, 7, " ", sek[0])
    yig(aylan(oddiy), 200, 5, " ", sek[1])
    yig(aylan(kop), 200, 4, " [pause] ", sek[1])
    ar = []
    for b in B:
        if b["id"]:
            continue
        m, q = "", []
        for x in b["q"]:
            t = re.sub(r"[ʻʼ‘’]", "'", x["xom"]).strip()
            if x["id"]:
                t = x["xom"]
                for a, c in AYTILISH:
                    t = t.replace(a, c)
                t = re.sub(r"[ʻʼ‘’]", "'", t).strip()
                m += (" " if m else "") + t
            else:
                t = "shu" if len(re.sub(r"\W", "", t)) <= 3 and ("," in t or t.endswith(".") or len(t) <= 2) else t.strip(".")
                m += f" [pause] {t} [pause]"
            q.append([x["id"], t])
        m = re.sub(r"\[pause\]\s+\[pause\]", "[pause]", m).strip()
        m = re.sub(r" \[pause\]$", ".", m)
        m = m[:1].upper() + m[1:] if not m.startswith("[") else m
        ar.append((m, q))
    yig(aylan(ar), 170, 3 if urug else 1, " [pause] ", sek[0])       # 0-urug': har aralash gap yakka o'zi
    return G


HZ = (116, 170)     # m1 ovozining odatdagi balandligi ~143 Hz; ba'zi urug'larda 200-235 Hz ga sakraydi, boshqa odamdek


def _oqit(ish, papka, k, n):
    """Gapiring muhitida ishlaydi. Ovoz balandligi chegaradan chiqsa, 3 soniyadayoq to'xtatib, boshqa urug' bilan boshlaydi."""
    import numpy as np
    from gapiring import Gapiring
    G = json.loads(Path(ish).read_text("utf-8"))
    t = Gapiring("large", path=str(MODEL / "gapiring_model"), threads=2)
    t._tts.meta["gen_seconds_padding"] = 25     # pauzalar ko'p: vaqt chegarasi gapni oxiridan kesib qo'ymasin
    for i, g in enumerate(G["g"]):
        f = Path(papka) / f"{g['nom']}.wav"
        if i % n != k or f.exists():
            continue
        a, eng, tarix = time.time(), None, []
        for u in range(6):
            b, uz, tekshirildi = [], 0, False
            for c in t.stream(g["matn"], voice="m1", role="assistant_formal", manner="neutral", pace="slow" if g["sekin"] else None, seed=G["urug"] + 10 * u):
                b.append(c)
                uz += len(c)
                if not tekshirildi and uz > 3.2 * SR:
                    tekshirildi = True
                    h = tovush(np.concatenate(b))
                    if h and not HZ[0] - 6 <= h <= HZ[1] + 8 and u < 5:
                        tarix.append(f"x{h:.0f}")
                        b = None
                        break
            if b is None:
                continue
            x = np.concatenate(b)
            H = [h for h in (tovush(x[j:j + 2 * SR]) for j in range(0, len(x), 2 * SR)) if h] or [143]     # har 2 soniyasi: o'rtasida sakrashi ham bor
            h = max(H, key=lambda h: abs(h - 143))
            tarix.append(f"{h:.0f}")
            if eng is None or abs(h - 143) < eng[0]:
                eng = (abs(h - 143), x)
            if HZ[0] - 8 <= h <= HZ[1] + 12:
                break
        with wave.open(str(f) + ".tmp", "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((np.clip(eng[1], -1, 1) * 32767).astype("<i2").tobytes())
        os.replace(str(f) + ".tmp", f)
        print(i, f.stem, round(len(eng[1]) / SR, 1), "s, ketdi", round(time.time() - a), " ".join(tarix), flush=True)


def oqit(urug, joylar=None, faqat=None, nom="", jarayon=3):
    import hashlib
    P = GAP / f"u{urug}{nom}"
    P.mkdir(parents=True, exist_ok=True)
    G = guruhlar(urug, joylar, faqat)
    for g in G:
        g["nom"] = hashlib.sha1(f"{g['sekin']}{g['matn']}".encode()).hexdigest()[:14]
    (P / "guruh.json").write_text(json.dumps(dict(urug=urug, g=G), ensure_ascii=False, indent=0), "utf-8")
    print(len(G), "guruh,", sum(len(g["matn"]) for g in G), "belgi", flush=True)
    py = MODEL / "muhit/Scripts/python.exe"
    J = [subprocess.Popen([str(py), "-I", "-X", "utf8", str(BU / "gapiring.py"), "_oqit", str(P / "guruh.json"), str(P), str(k), str(jarayon)],
                          creationflags=getattr(subprocess, "BELOW_NORMAL_PRIORITY_CLASS", 0)) for k in range(jarayon)]
    if any([j.wait() for j in J]):
        sys.exit("oqitishda xato")


# ---------------------------------------------------------------- bo'lish
def wav(f):
    import numpy as np
    with wave.open(str(f)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768


def jimliklar(x, chegara=0.012, eng_kam=0.09):
    """[(boshi, oxiri)] sekundda; ovoz balandligi 20 ms oynada."""
    import numpy as np
    s = np.concatenate([[0], np.cumsum(x.astype(np.float64) ** 2)])
    n = np.arange(0, len(x), 120)
    e = np.sqrt(np.maximum(0, s[np.minimum(len(x), n + 240)] - s[np.maximum(0, n - 240)]) / 480)
    q, r, a = np.append(e < chegara, False), [], None
    for i, v in enumerate(q):
        if v and a is None:
            a = i
        if not v and a is not None:
            if (i - a) * 120 / SR >= eng_kam:
                r.append((a * 120 / SR, i * 120 / SR))
            a = None
    return r


def kutilgan(t):
    """Bo'lakning taxminiy davomiyligi (ichidagi jimliklarsiz), soniya."""
    t = re.sub(r"\d+", "o'n beshinchi", t)
    return 0.17 + 0.066 * len(re.sub(r"[^a-zA-Z]", "", t.replace("sh", "s").replace("ch", "c")))


def bol(x, q, uzun=None):
    """x yozuvini len(q) bo'lakka bo'ladi. Jimliklardan qaysi biri bo'laklar orasi ekanini davomiyliklarga qarab topadi;
    jimlik chegarasi va gapirish tezligi bir necha xil olinadi, eng mosi qoladi. Qaytaradi: [(boshi, oxiri)], [shubha]."""
    import numpy as np
    balandlik = float(np.sqrt((x[np.abs(x) > 0.01] ** 2).mean()))
    eng = None
    for ch in (0.05, 0.08, 0.12, 0.17):
        J = jimliklar(x, balandlik * ch)
        tez = 1.0
        for _ in range(3):
            r, sh = _bol(len(x) / SR, J, q, tez)
            if r is None:
                break
            nisbat = [(b - a) / kutilgan(t) for (a, b), (_, t) in zip(r, q)]
            if eng is None or sum(sh) < eng[0]:
                eng = (sum(sh), r, sh)
            tez = float(np.clip(np.median(nisbat), 0.7, 1.7))
    return (eng[1], eng[2]) if eng else (None, None)


def _bol(T, J, q, tez):
    import math
    J = list(J)
    if not J or J[0][0] > 0.02:
        J.insert(0, (0.0, 0.0))
    if J[-1][1] < T - 0.02:
        J.append((T, T))
    n, m = len(q), len(J)
    if m < n + 1:
        return None, None
    K = [kutilgan(t) * tez for _, t in q]
    IN = [len(re.findall(r"[,.!?:] ", t)) for _, t in q]
    INF = 1e9
    D = [[INF] * m for _ in range(n + 1)]       # D[i][j]: birinchi i bo'lak j-jimlikda tugadi
    I = [[0] * m for _ in range(n + 1)]
    D[0][0] = 0
    for i in range(1, n + 1):
        for j in range(i, m):
            jim = 0.0                           # bo'lak ichida qolgan jimlik
            for k in range(j - 1, max(i - 2, j - 16), -1):
                d = J[j][0] - J[k][1] - jim
                if D[i - 1][k] < INF and d > 0.05:
                    ort = max(0.0, jim - 0.7 * IN[i - 1] - 0.12)
                    c = 2.2 * abs(math.log(d / K[i - 1])) ** 1.5 + ort * 2.5 + max(0.0, 0.3 - (J[j][1] - J[j][0])) * (2 if j < m - 1 else 0)
                    if D[i - 1][k] + c < D[i][j]:
                        D[i][j], I[i][j] = D[i - 1][k] + c, k
                jim += J[k][1] - J[k][0]
    if D[n][m - 1] >= INF:
        return None, None
    j, r, sh = m - 1, [], []
    for i in range(n, 0, -1):
        k = I[i][j]
        r.append((J[k][1], J[j][0]))
        sh.append(round(D[i][j] - D[i - 1][k], 2))
        j = k
    return r[::-1], sh[::-1]


# ---------------------------------------------------------------- tekshirish
def harfla(s):
    """Tanuvchi har xil yozadigan tovushlar bir xil ko'rinishga keladi."""
    s = re.sub(r"[ʻʼ‘’`']", "", s.lower())
    for a, b in (("sh", "s"), ("ş", "s"), ("ʃ", "s"), ("ch", "c"), ("ç", "c"), ("č", "c"), ("ts", "s"), ("kh", "h"), ("ğ", "g"), ("gh", "g"), ("ı", "i"), ("ö", "o"), ("ü", "u"),
                 ("ә", "a"), ("ə", "a"), ("ä", "a"), ("å", "o"), ("é", "e"), ("x", "h"), ("q", "k"), ("w", "v"), ("y", "i"), ("z", "s"), ("d", "t"), ("b", "p"), ("o", "a"), ("u", "o"), ("f", "p"), ("g", "k"), ("j", "c")):
        s = s.replace(a, b)
    return re.sub(r"(.)\1+", r"\1", re.sub(r"[^a-z]", "", s))


def sonli(s):
    """Raqamlar so'z bilan (tanuvchi matnida ham, asl matnda ham)."""
    B1 = "nol bir ikki uch tort besh olti yetti sakkiz toqqiz".split()
    B10 = " on yigirma ottiz qirq ellik oltmish yetmish sakson toqson".split(" ")

    def y(n):
        if n < 10:
            return B1[n]
        if n < 100:
            return B10[n // 10] + (" " + B1[n % 10] if n % 10 else "")
        if n < 1000:
            return ("" if n < 200 else B1[n // 100] + " ") + "yuz" + (" " + y(n % 100) if n % 100 else "")
        return ("bir " if n < 2000 else y(n // 1000) + " ") + "ming" + (" " + y(n % 1000) if n % 1000 else "")
    s = re.sub(r"(\d+)-(dars|qism|yil)", lambda m: y(int(m[1])) + ("nchi " if y(int(m[1]))[-1] in "aeiou" else "inchi ") + m[2], s)
    return re.sub(r"\d{1,4}", lambda m: " " + y(int(m[0])) + " ", s)


def tekisla(a, b, ega):
    """a (kutilgan harflar) va b (eshitilgan): har egaga tushgan xatolar soni."""
    import numpy as np
    A, B = len(a), len(b)
    G = np.zeros((A + 1, B + 1), np.int32)
    G[0] = ar = np.arange(B + 1)
    bb = np.frombuffer(b.encode(), np.uint8)
    for i in range(1, A + 1):
        v = np.concatenate([[i], np.minimum(G[i - 1, 1:] + 1, G[i - 1, :-1] + (bb != ord(a[i - 1])))])
        G[i] = np.minimum.accumulate(v - ar) + ar
    i, j, E = A, B, {}
    while i or j:
        g = ega[max(0, i - 1)]
        if i and j and G[i, j] == G[i - 1, j - 1] + (a[i - 1] != b[j - 1]):
            E[g] = E.get(g, 0) + int(a[i - 1] != b[j - 1])
            i, j = i - 1, j - 1
        elif i and G[i, j] == G[i - 1, j] + 1:
            E[g] = E.get(g, 0) + 1
            i -= 1
        else:
            E[g] = E.get(g, 0) + 1
            j -= 1
    return E


def _eshit(ish, k, n):
    """Bo'laklarni aralash tartibda ulab tinglaydi (qo'shnisi boshqa bo'lgani uchun noto'g'ri kesilgani ham bilinadi)."""
    import numpy as np
    from faster_whisper import WhisperModel
    ish = Path(ish)
    Q = json.loads(ish.read_text("utf-8"))
    w = WhisperModel(Q["model"], device="cpu", compute_type="int8", cpu_threads=2)
    Z = np.load(ish.with_suffix(".npz"))
    x16 = Z["x"]
    out = open(ish.with_suffix(f".{k}.jsonl"), "a", encoding="utf-8")
    bor = {json.loads(q)["i"] for q in open(ish.with_suffix(f".{k}.jsonl"), encoding="utf-8")}
    for i, oy in enumerate(Q["oynalar"]):
        if i % n != k or i in bor:
            continue
        b = []
        for c in oy:
            u, v = Q["b"][c][1:3]
            b += [x16[u:v].astype(np.float32) / 32768, np.zeros(5600, np.float32)]
        s, _ = w.transcribe(np.concatenate(b), language="uz", beam_size=3, temperature=0, condition_on_previous_text=False,
                            no_repeat_ngram_size=3, max_new_tokens=200, without_timestamps=True)
        t = " ".join(z.text.strip() for z in s)
        h = [harfla(sonli(Q["b"][c][0])) for c in oy]
        ega = [c for c, a in zip(oy, h) for _ in a]
        E = tekisla("".join(h), harfla(sonli(t)), ega)
        out.write(json.dumps(dict(i=i, t=t, e={c: round(E.get(c, 0) / max(1, len(a)), 2) for c, a in zip(oy, h)}), ensure_ascii=False) + "\n")
        out.flush()


def eshit(B, nom, model="small", uzun=22, marta=1, jarayon=3):
    """B: [(kalit, matn, 24 kHz yozuv)] → {kalit: [xato ulushi, ...]}, {kalit: eshitilgan oyna matni}"""
    import random
    import numpy as np
    from scipy.signal import resample_poly
    P = GAP / "eshit"
    P.mkdir(exist_ok=True)
    x, b, u = [], [], 0
    for _, t, y in B:
        z = resample_poly(y, 2, 3).astype(np.float32)
        z = z * (0.1 / max(1e-4, np.sqrt((z[np.abs(z) > 0.01] ** 2).mean() if (np.abs(z) > 0.01).any() else 1)))
        x.append((np.clip(z, -1, 1) * 32767).astype(np.int16))
        b.append([t, u, u + len(z)])
        u += len(z)
    O = []
    for m in range(marta):
        ix = list(range(len(B)))
        random.Random(7 + m).shuffle(ix)
        oy, s = [], 0
        for c in ix:
            d = (b[c][2] - b[c][1]) / 16000 + 0.35
            if oy and s + d > uzun:
                O.append(oy)
                oy, s = [], 0
            oy.append(c)
            s += d
        O.append(oy)
    np.savez(P / f"{nom}.npz", x=np.concatenate(x))
    (P / f"{nom}.json").write_text(json.dumps(dict(model=model, b=b, oynalar=O), ensure_ascii=False), "utf-8")
    for f in P.glob(f"{nom}.*.jsonl"):
        f.unlink()
    print(len(B), "bo'lak,", len(O), "oyna,", round(u / 16000), "s", flush=True)
    J = [subprocess.Popen([sys.executable, "-X", "utf8", str(BU / "gapiring.py"), "_eshit", str(P / f"{nom}.json"), str(k), str(jarayon)],
                          creationflags=getattr(subprocess, "BELOW_NORMAL_PRIORITY_CLASS", 0)) for k in range(jarayon)]
    if any([j.wait() for j in J]):
        sys.exit("eshitishda xato")
    X, T = {}, {}
    for f in P.glob(f"{nom}.*.jsonl"):
        for q in open(f, encoding="utf-8"):
            q = json.loads(q)
            for c, e in q["e"].items():
                X.setdefault(B[int(c)][0], []).append(e)
                T.setdefault(B[int(c)][0], []).append(q["t"])
    return X, T


def qirq(x, a, b, jim=0.45):
    """Bo'lakni kesib oladi: chetlari silliq, ichidagi uzun jimliklar qisqaradi."""
    import numpy as np
    a, b = max(0, int((a - 0.05) * SR)), min(len(x), int((b + 0.09) * SR))
    y = x[a:b].copy()
    bal = float(np.sqrt((y[np.abs(y) > 0.01] ** 2).mean())) if (np.abs(y) > 0.01).any() else 0.1
    for u, v in reversed(jimliklar(y, bal * 0.08)):
        if u > 0.1 and v < len(y) / SR - 0.12 and v - u > jim:
            o = int((u + jim / 2) * SR)
            y = np.concatenate([y[:o], y[int((v - jim / 2) * SR):]])
    n = int(0.012 * SR)
    y[:n] *= np.linspace(0, 1, n)
    y[-2 * n:] *= np.linspace(1, 0, 2 * n)
    return y


def tovush(y):
    """Ovoz balandligi (Hz) o'rtachasi."""
    import numpy as np
    if len(y) < 1300:
        return 0
    o = []
    S = np.lib.stride_tricks.sliding_window_view(y, 1200)[:len(y) - 1200:360].astype(np.float64)
    S = S - S.mean(1, keepdims=True)
    S = S[np.abs(S).max(1) >= 0.04]
    if not len(S):
        return 0
    F = np.fft.rfft(S, 2400)
    A = np.fft.irfft(np.abs(F) ** 2, 2400)[:, :1200] / (1200 - np.arange(1200))
    for a in A:
        z = a[80:370]
        if z.max() < 0.5 * a[0]:
            continue
        k = int(z.argmax())
        if 0 < k < len(z) - 1:
            k = 1 + int(np.argmax((z[1:-1] >= 0.93 * z.max()) & (z[1:-1] >= z[:-2]) & (z[1:-1] >= z[2:])))
        o.append(SR / (k + 80))
    return round(float(np.median(o)), 1) if len(o) > 3 else 0


def kes(nom):
    """u<nom> papkadagi yozuvlarni bo'laklarga kesadi → [(id, matn, yozuv, shubha, guruh)]"""
    P = GAP / f"u{nom}"
    B = []
    for g in json.loads((P / "guruh.json").read_text("utf-8"))["g"]:
        f = P / f"{g['nom']}.wav"
        if not f.exists():
            continue
        x = wav(f)
        r, sh = bol(x, g["q"])
        if r is None:
            print("bo'linmadi:", g["matn"][:90])
            continue
        for (i, t), (a, b), s in zip(g["q"], r, sh):
            if i:
                B.append((i, t, qirq(x, a, b), s, g["nom"]))
    return B


# ---------------------------------------------------------------- tanlash
def nomzodlar():
    """Hamma u* papkalardagi kesilgan bo'laklar: {id: [dict(k, matn, y, sh, hz, bal, dav)]}. Kesish natijasi saqlab qo'yiladi."""
    import numpy as np
    N = {}
    kerak = {q["id"] for b in json.loads((GAP / "ish.json").read_text("utf-8")) for q in ([b] if b["id"] else b["q"]) if q["id"]}
    for P in sorted(GAP.glob("u*")):
        if P.name.endswith("_sinov") or not (P / "guruh.json").exists():
            continue
        f = P / "kesilgan.pkl"
        belgi = (len(list(P.glob("*.wav"))), (P / "guruh.json").stat().st_mtime, Path(__file__).stat().st_mtime)
        z = pickle.loads(f.read_bytes()) if f.exists() else (0, 0)
        if z[0] != belgi:
            z = (belgi, [(*c, tovush(c[2])) for c in kes(P.name[1:])])
            f.write_bytes(pickle.dumps(z))
        for i, t, y, sh, g, hz in z[1]:
            if i in kerak:
                N.setdefault(i, []).append(dict(k=f"{P.name}/{g}/{i}", matn=t, y=y, sh=sh, hz=hz, dav=len(y) / SR,
                                                bal=float(np.sqrt((y[np.abs(y) > 0.01] ** 2).mean())) if (np.abs(y) > 0.01).any() else 0))
    return N


def madinalar():
    """{id: (matn, eski Madina yozuvi)} — solishtirish uchun"""
    from faster_whisper.audio import decode_audio
    R = {}
    for b in json.loads((GAP / "ish.json").read_text("utf-8")):
        for q in ([b] if b["id"] else b["q"]):
            if q["id"] and q["ref"]:
                y = decode_audio(str(KESH / q["ref"]), sampling_rate=SR)
                R[q["id"]] = (aytilish(q.get("matn") or q["xom"]), qirq(y, 0, len(y) / SR))
    return R


def narx(c, X, mad):
    """Nomzodning kamchiligi: tanuvchi xatosi (Madinanikidan ortig'i), balandlik, sustlik, kesish shubhasi."""
    e = X.get(c["k"])
    if not e:
        return 9
    e = sorted(e)[:max(1, (len(e) + 1) // 2)]           # tanuvchi ba'zan butun oynani yo'qotadi: yaxshi yarmi olinadi
    x = sum(e) / len(e)
    n = max(0, x - max(0.12, mad.get("M/" + c["id"], 0.2)))
    if c["dav"] > 0.8 and c["hz"]:
        n += max(0, abs(c["hz"] - 143) - 32) * 0.012
    n += 0.4 if c["bal"] < 0.045 else 0.15 if c["bal"] < 0.06 else 0
    n += max(0, c["sh"] - 4) * 0.05
    kut = kutilgan(c["matn"]) * 1.35
    return round(n + max(0, c["dav"] / kut - 2.0) * 0.5 + max(0, 0.45 - c["dav"] / kut) * 3, 3)


NAT = GAP / "xato.json"


def bahola(marta=1, hammasi=False, jarayon=3):
    """Yangi nomzodlarni (yoki hammasi=False da faqat shubhalilarini) tinglab, natijani xato.json ga qo'shadi."""
    X = json.loads(NAT.read_text("utf-8")) if NAT.exists() else {}
    N = nomzodlar()
    for i, r in N.items():
        for c in r:
            c["id"] = i
    mad = {k: sum(v) / len(v) for k, v in X.items() if k.startswith("M/")}
    B = [(c["k"], c["matn"], c["y"]) for r in N.values() for c in r if c["k"] not in X or (not hammasi and marta > 1 and min(narx(z, X, mad) for z in r) > 0.1 and len(X[c["k"]]) < 5)]
    if not any(k.startswith("M/") for k in X) and not (GAP / "eshit/madina.json").exists():
        B += [("M/" + i, t, y) for i, (t, y) in madinalar().items()]
    if B:
        Y, T = eshit(B, "baho", marta=marta, jarayon=jarayon)
        X = json.loads(NAT.read_text("utf-8")) if NAT.exists() else {}      # shu orada boshqa ish ham yozgan bo'lishi mumkin
        for k, v in Y.items():
            X[k] = X.get(k, []) + v
        NAT.write_text(json.dumps(X, ensure_ascii=False), "utf-8")
    return X, N


CHEGARA = 0.13


def tanla(X=None, N=None):
    """Har bo'lakning eng yaxshisi → {id: nomzod}, yomonlar ro'yxati"""
    X = X or json.loads(NAT.read_text("utf-8"))
    N = N or nomzodlar()
    mad = {k: sum(v) / len(v) for k, v in X.items() if k.startswith("M/")}
    T, yomon = {}, []
    for i, r in N.items():
        for c in r:
            c["id"] = i
            c["narx"] = narx(c, X, mad)
        T[i] = min(r, key=lambda c: c["narx"])
    BIR = {}                                            # ayni matn boshqa joyda toza chiqqan bo'lsa, o'shanisi olinadi
    for c in T.values():
        m = re.sub(r"[^a-z]", "", c["matn"].lower())
        if m not in BIR or c["narx"] < BIR[m]["narx"]:
            BIR[m] = c
    for i in N:
        if T[i]["narx"] > CHEGARA:
            T[i] = BIR[re.sub(r"[^a-z]", "", T[i]["matn"].lower())]
        if T[i]["narx"] > CHEGARA:
            yomon.append(i)
    kerak = {q["id"] for b in json.loads((GAP / "ish.json").read_text("utf-8")) for q in ([b] if b["id"] else b["q"]) if q["id"]}
    yoq = [i for i in kerak if i not in T]
    return T, yomon, yoq, X


def joyla():
    """Tanlangan bo'laklar → _kesh/<kalit>.mp3 (48 kbit/s, 24 kHz, har kadr 144 bayt: yasash.py shunday ulaydi)."""
    import imageio_ffmpeg
    import numpy as np
    from concurrent.futures import ThreadPoolExecutor
    import yasash as Y
    T, yomon, yoq, _ = tanla()
    ff = imageio_ffmpeg.get_ffmpeg_exe()

    def bir(z):
        i, c = z
        y = c["y"]
        y = y * min(0.118 / max(c["bal"], 0.02), 0.75 / np.abs(y).max())
        b = subprocess.run([ff, "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "48k", "-reservoir", "0",
                            "-write_xing", "0", "-id3v2_version", "0", "-f", "mp3", "-"], input=y.astype("<f4").tobytes(), capture_output=True, check=True).stdout
        assert b[0] == 0xFF and len(b) % Y.KADR == 0 and all(b[k] == 0xFF and b[k + 1] == b[1] for k in range(0, len(b), Y.KADR)), (i, len(b))
        f = KESH / (Y.kalit(Y.UZ, i, "+0%") + ".mp3")
        f.write_bytes(b)
        return len(b)
    with ThreadPoolExecutor(6) as p:
        s = sum(p.map(bir, T.items()))
    print(len(T), "bo'lak joylandi,", round(s / Y.KADR * Y.MS / 60000, 1), "daqiqa; shubhali", len(yomon), "yo'q", len(yoq))


def main():
    a = sys.argv[1:]
    joy = a[2].split(",") if len(a) > 2 and a[0] == "oqit" else None
    if a[0] == "royxat":
        royxat()
    elif a[0] == "_oqit":
        _oqit(a[1], a[2], int(a[3]), int(a[4]))
    elif a[0] == "oqit":
        oqit(int(a[1]), joy, nom="_sinov" if joy else "")
    elif a[0] == "_eshit":
        _eshit(a[1], int(a[2]), int(a[3]))
    elif a[0] == "tekshir":                     # tekshir [necha marta]
        X, N = bahola(int(a[1]) if len(a) > 1 else 1, jarayon=4)
        T, yomon, yoq, _ = tanla(X, N)
        print(len(T), "bo'lak, shubhali", len(yomon), "yo'q", len(yoq))
        for i in yomon:
            print(f"  {T[i]['narx']:.2f} {T[i]['matn'][:80]}  hz {T[i]['hz']} bal {T[i]['bal']:.3f} sh {T[i]['sh']} {T[i]['dav']:.2f}s {X.get(T[i]['k'])} M {X.get('M/' + i)}")
    elif a[0] == "qayta":                       # qayta 1: shubhali va yo'q bo'laklarni boshqa urug' bilan o'qitish
        T, yomon, yoq, _ = tanla()
        oqit(int(a[1]), faqat=set(yomon + yoq), nom="q")
    elif a[0] == "tanla":
        joyla()


if __name__ == "__main__":
    main()
