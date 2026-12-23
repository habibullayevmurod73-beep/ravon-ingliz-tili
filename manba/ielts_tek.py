"""Test izohlaridagi iqtiboslar matnda bormi, to'g'ri variant uzunligi bilan bilinib qolmaydimi, savollar tartibi matn tartibiga mosmi."""
import re, sys
sys.argv = ["x", "--tekshir"]
import ielts as I

N = lambda s: re.sub(r"\s+", " ", re.sub(r"[^a-z0-9' ]+", " ", s.lower())).strip()
yoq = jami = uz = mc = 0
for t in range(1, 1 + len(list(I.BU.glob("t*_reading.txt")))):
    for tur in "LR":
        for d in I.test_oqi(f"t{t}_{'listening' if tur == 'L' else 'reading'}.txt", tur):
            M = [N(x[1]) for x in d["m"]]
            B = " ".join(M)
            for b in d["b"]:
                oldin = -1
                for q in b["q"]:
                    if "i" not in q:
                        continue
                    n = q.get("n") or q["g"][0]["n"]
                    for x in re.findall(r"\*(.+?)\*", q["i"]):
                        for y in re.split("…", x):
                            y = N(y)
                            if len(y) > 5:
                                jami += 1
                                if y not in B:
                                    yoq += 1
                                    print(f"{t}{tur}{d['n']} {n}: {y}")
                    if tur == "L" and b["tur"] in ("fill", "mc", "match", "short", "two"):
                        i = [B.find(N(y)) for x in re.findall(r"\*(.+?)\*", q["i"]) for y in x.split("…") if len(N(y)) > 5]
                        i = [z for z in i if z >= 0]
                        if i:
                            if min(i) < oldin:
                                print(f"  tartib {t}{tur}{d['n']} {n}")
                            oldin = min(i)
                    if b["tur"] == "mc":
                        L = [len(v) for v in q["v"]]
                        mc += 1
                        uz += L["ABCDEFGHIJ".index(q["j"][0])] == max(L)
print(f"iqtibos {jami}, topilmadi {yoq}; eng uzun variant to'g'ri: {uz}/{mc}")
