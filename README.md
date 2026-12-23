# Ravon — ingliz tili

Oʻzbek tilida tushuntirilgan ingliz tili kursi: noldan B2 darajasigacha. Telefonga dastur kabi oʻrnatiladi, internetsiz ham ishlaydi.

- 78 haftalik reja: dastur har kuni nima qilishni aytadi. Oddiy (kuniga oʻrtacha 22 daqiqa) va jadal (kuniga 1 soatcha) tartib bor
- 48 ta dars: ovozli video dars, soʻzlar, grammatika, mashqlar, rolli suhbat va test
- «Temurning yoʻli»: 48 qismli ovozli hikoya, savollari va diktor bilan birga aytish mashqi bilan
- 193 ta savol-javob, 30 ta hayotiy vaziyat, 20 ta talaffuz mavzusi, tezkor tarjima va erkin gapirish
- Yozma va ogʻzaki xatoni topib, sababini oʻzbekcha tushuntiradi. Xatolar daftarga yoziladi va qayta soʻraladi
- 1850 dan ortiq soʻz va ibora, oraliqli takrorlash bilan
- 4 ta daraja imtihoni va boshlangʻich darajani aniqlash testi
- Lugʻat: 37 600 dan ortiq soʻz va ibora, ikki tomonlama qidiruv (inglizcha–oʻzbekcha), oʻz soʻzlaringiz roʻyxati
- Darajali 30 ta oʻqish matni va «Grammatika plus» (15 mavzu)
- IELTS boʻlimi: imtihon qoidalari, 28 ta strategiya darsi, 2 ta toʻliq Listening va Reading testi, General Training Reading, 19 ta Writing topshirigʻi, 8 ta Speaking toʻplami, 12 haftalik reja va ball hisoblagich

Ogʻzaki va insho xatolarini qoidalar asosida topadi: koʻp uchraydigan xatolarni taniydi, hammasini emas.

IELTS boʻlimi norasmiy. Hamma matn, savol va yozuv shu dastur uchun yozilgan, rasmiy test savollari ishlatilmagan. Ballar taxminiy. IELTS – British Council, IDP va Cambridge University Press & Assessment tovar belgisi, ularning bu dasturga aloqasi yoʻq.

## Telefonga oʻrnatish

**Android:** saytni Chrome’da oching → uch nuqta → «Ilovani oʻrnatish».
**iPhone:** saytni Safari’da oching → «Ulashish» → «Ekranga qoʻshish».

## Darslarni oʻzgartirish

Dars matnlari `manba/*.txt` fayllarida. Oʻzgartirgandan keyin:

```
pip install edge-tts
python manba/yasash.py
node manba/sinov.js
node manba/sinov2.js
```

IELTS matnlari `manba/ielts/`, lugʻat `manba/lugat/` papkasida:

```
python manba/ielts.py
python manba/lugat/yasash_lugat.py
node manba/sinov3.js
node manba/sinov4.js
node manba/sinov_lugat.js
node manba/sinov_lugat2.js
```

## Manbalar

`data/lugat.txt` qoʻlda yozilgan 7 300 dan ortiq soʻz va quyidagi ochiq manbalardan yigʻilgan. Shuning uchun bu fayl CC BY-SA 4.0 litsenziyasi bilan tarqatiladi:

- UzWordnet (LDKR Group), CC BY-SA
- Wiktionary (kaikki.org orqali), CC BY-SA
- Princeton WordNet 3.0, WordNet License
- FrequencyWords (hermitdave), CC BY-SA 4.0

Ochiq lugʻatdan olingan tarjimalar bittalab tekshirilmagan, dasturda ular belgilab koʻrsatiladi.

Ovozlar Microsoft Edge matnni oʻqish xizmati bilan yaratilgan. YouTube videolari oʻz egalariga tegishli va YouTube orqali koʻrsatiladi.
