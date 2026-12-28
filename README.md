# Tilmoch — ingliz tili

Oʻzbek tilida tushuntirilgan ingliz tili kursi: noldan B2 gacha, keyin C1 va IELTS tayyorgarligi. Telefonga dastur kabi oʻrnatiladi, internetsiz ham ishlaydi.

- 104 haftalik reja: dastur har kuni nima qilishni aytadi. Oxirgi 26 haftasi «C1 · IELTS 7+» bosqichi. Oddiy va jadal tartib bor
- 48 ta dars: ovozli video dars, soʻzlar, grammatika, mashqlar, rolli suhbat va test
- «Temurning yoʻli»: 48 qismli ovozli hikoya, savollari va diktor bilan birga aytish mashqi bilan
- 193 ta savol-javob, 30 ta hayotiy vaziyat, 20 ta talaffuz mavzusi, tezkor tarjima va erkin gapirish
- Yozma va ogʻzaki xatoni topib, sababini oʻzbekcha tushuntiradi. Xatolar daftarga yoziladi va qayta soʻraladi
- 6300 dan ortiq soʻz va ibora, 236 mavzuda, akademik soʻzlar bilan. Reja har kuni 7–10 ta yangi soʻz beradi, oldingilarini oraliqli takrorlatadi
- 4 ta daraja imtihoni va boshlangʻich darajani aniqlash testi
- Lugʻat: 35 200 dan ortiq soʻz va ibora, shundan 11 400 tasi shu kurs uchun yozilgan. Ikki tomonlama qidiruv (inglizcha–oʻzbekcha), oʻz soʻzlaringiz roʻyxati
- Darajali 46 ta oʻqish matni (A2–C1) va «Grammatika plus» (21 mavzu)
- IELTS boʻlimi: imtihon qoidalari, 28 ta strategiya darsi, 6 ta toʻliq Listening va Reading testi, General Training Reading, 27 ta Writing topshirigʻi, 12 ta Speaking toʻplami, 12 haftalik reja va ball hisoblagich
- Writing va Speaking uchun taxminiy ball: 4 mezon, sababi va keyingi qadam bilan. Hammasi telefonning oʻzida hisoblanadi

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
node manba/sinov5.js
node manba/sinov6.js
```

Oʻzbekcha matn oʻzgarsa, avval uning ovozi Gapiring bilan yasaladi (`manba/gapiring.py` boshidagi izohga qarang). `yasash.py` yetishmagan boʻlaklarni oʻzi aytadi.

IELTS matnlari `manba/ielts/`, lugʻat `manba/lugat/` papkasida:

```
python manba/ielts.py
python manba/lugat/yasash_lugat.py
node manba/sinov3.js
node manba/sinov4.js
node manba/sinov_lugat.js
node manba/sinov_lugat2.js
node manba/sinov_ball.js
```

Belgi: `python manba/belgi.py`. Brauzerdagi sinovlar: `manba/ui_ielts.js`, `manba/ui_ball.js`, `manba/ui_sinov.js`.

Mavzu soʻzlari: `manba/mavzular3.txt` da tarjimasiz yozilgan soʻzning tarjimasi `manba/lugat/asosiy*.txt` dan olinadi. Gaplarning boshqa toʻgʻri tarjimalari: `manba/variant1.txt`, `variant2.txt`.

## Ball qanday chiqadi

**Writing.** `js/ball.js` matndan 50 ga yaqin belgini oʻlchaydi (hajm, xatolar, imlo, soʻz darajasi, gap tuzilishi, bogʻlovchilar). Vaznlar (`data/ball.json`) insonlar baholagan ochiq toʻplamlarda topilgan: ELLIPSE (3 911 insho) va IELTS insholari toʻplami (1 056 ta). Insholarning oʻzi bu yerga qoʻyilmagan. Oʻqitishda koʻrilmagan 113 ta IELTS inshosida: farq 0,5 balldan oshmagani 53%, 1 balldan oshmagani 81%. Task 2 da 64% va 79%, Task 1 da 34% va 83%. Xatlar toʻplamda boʻlmagan, shuning uchun ularga alohida tuzatish qoʻlda berilgan (`manba/sinov5.js` da toʻrtta xat bilan tekshiriladi). Mazmun va dalil mantiqi baholanmaydi.

**Speaking.** Brauzer nutqni matnga aylantiradi, dastur tezlik, pauza, hajm, soʻz xilma-xilligi, xato va gap tuzilishini oʻlchaydi. Chegaralar IELTS tadqiqotlaridagi (Seedhouse 2014, Kang 2023) raqamlarga tayanadi. Haqiqiy imtihon yozuvlarida sinalmagan.

Vaznlarni qayta topish uchun CSV fayllarni `manba/_kesh/insho_ielts/` va `manba/_kesh/insho_ellipse/` ga qoʻying, keyin:

```
node manba/ball/belgilar.js
python manba/ball/ornat.py
```

## Manbalar

`data/lugat.txt` qoʻlda yozilgan 7 300 dan ortiq soʻz va quyidagi ochiq manbalardan yigʻilgan. Shuning uchun bu fayl CC BY-SA 4.0 litsenziyasi bilan tarqatiladi:

- UzWordnet (LDKR Group), CC BY-SA
- Wiktionary (kaikki.org orqali), CC BY-SA
- Princeton WordNet 3.0, WordNet License
- FrequencyWords (hermitdave), CC BY-SA 4.0

Ochiq lugʻatdan olingan tarjimalar bittalab tekshirilmagan, dasturda ular belgilab koʻrsatiladi.

Ball vaznlari quyidagi toʻplamlarda oʻrgatilgan: [ELLIPSE Corpus](https://github.com/scrosseye/ELLIPSE-Corpus) va [IELTS Writing Scored Essays](https://huggingface.co/datasets/nlpatunt/D_Ielts_Writing_Dataset).

Video darslar va hikoya filmlaridagi oʻzbekcha ovoz: Gapiring by Gapi (https://gapi.uz), an adaptation of Kyutai Pocket TTS, CC BY 4.0. Yozuvlar boʻlaklarga kesilgan, balandligi tenglashtirilgan va mp3 ga oʻtkazilgan. Inglizcha ovozlar Microsoft Edge matnni oʻqish xizmati bilan yaratilgan. YouTube videolari oʻz egalariga tegishli va YouTube orqali koʻrsatiladi.
