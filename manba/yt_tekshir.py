"""Har dars uchun YouTube videosini tekshiradi (oembed) va youtube.json yozadi."""
import json, urllib.request, urllib.parse
D = {1:["KwDJnXt3ZVQ","CQrH4a9Tx4o"],2:["7aWhs5G6I-I","rNh3VYiNZL8"],3:["yJNr3BrmiGo","adLQ7j1tkNs"],4:["ryRu8zFCKZE"],5:["RdwhKOhT0GI"],
7:["U-vMdpfxbnw","yTMyd2xbkXM"],8:["xFsYrTIndhI"],10:["j9b1CNN_rFU"],11:["jkNt2LT2s-o"],12:["gEdPVA-6rVs"],13:["3aQOLTfnAOc"],
17:["PgsG98vByiw"],20:["-8660VeIj4U"],21:["jcAX1RtKq3U"],22:["FAhpT7BH7GE"],23:["oFPxkHkgW-c","dJc0oRlIfoY"],24:["LNicrQokR0E","XxGzMZZ_Hjc"],25:["9eE7yFxKkyM"],
26:["uTB5I8V9Eog"],27:["VY5nh_-1phQ"],28:["8_nhtAwI0dA"],29:["jwmKjgwlMk8"],30:["70w98yeKj74"],31:["K-MKAjvvcsw"],32:["3OuqzHxlrHc"],33:["1iC_rULeuZc"],
34:["nI5zaB6QL-o"],35:["ohR163PgEK4"],36:["L-wTVCByxzk"],37:["3dA7P5arkyc"],38:["TWw8We_ElLo"],41:["vyvGJrB7WNM"],42:["P4_kqBsj2sE"],45:["elPHkXNxi2g"],46:["CzoxIVPtPgI"],
9:["gYq-ilAbxDM"],39:["CQrH4a9Tx4o"],40:["21L-m_hPJ7g"],43:["b5DOQ7iOzO4"],48:["fcN0BXzK8bg"],47:["_LlyKiROzhU"]}
out={}
for n,ids in sorted(D.items()):
    for v in ids:
        try:
            u="https://www.youtube.com/oembed?format=json&url="+urllib.parse.quote(f"https://www.youtube.com/watch?v={v}")
            j=json.load(urllib.request.urlopen(u,timeout=20)); print(n,v,j["author_name"],"|",j["title"])
            out.setdefault(str(n),{"id":v,"nom":j["title"],"kanal":j["author_name"]})
        except Exception as x: print(n,v,"XATO",x)
json.dump(out,open("youtube.json","w",encoding="utf-8"),ensure_ascii=False,indent=1)
