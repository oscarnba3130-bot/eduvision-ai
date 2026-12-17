# EDUVISION AI — Gemini bilan ishlaydigan versiya

AI O'qituvchi bo'limi endi **haqiqiy Google Gemini** orqali javob beradi.
Test, Bosh sahifa, Xatolar tahlili, Shaxsiy reja va Rivojlanish bo'limlari avvalgidek ishlaydi.

---

## 📁 Loyiha fayllari

```
eduvision-ai/
├── server.js              ← Serverni ishga tushiradi (npm start)
├── src/
│   ├── app.js             ← /api/tutor, /api/quiz va /api/health manzillari
│   ├── quiz.js            ← Gemini bilan yangi test savollari tuzish
│   └── tutor.js           ← Gemini bilan ishlash, xatolarni tushunarli qilish
├── public/
│   └── index.html         ← Sayt (dizayn o'zgarmagan, faqat AI O'qituvchi yangilangan)
├── scripts/
│   └── check-gemini.js    ← Gemini ulanishini tekshirish (npm run check)
├── tests/
│   └── api.test.js        ← Avtomatik testlar (npm test)
├── .env.example           ← Sozlamalar namunasi
├── .gitignore             ← .env va node_modules GitHub'ga tushmasligi uchun
├── package.json
└── README.md              ← Shu fayl
```

> 🔒 **API kalit faqat `.env` faylida turadi.** U `index.html` ichida ham, brauzerda ham yo'q.
> Brauzer faqat o'zimizning serverimizga (`/api/tutor`) murojaat qiladi, server esa Gemini'ga.

---

## 🪟 Windows 11 da ishga tushirish (bosqichma-bosqich)

### 1-qadam. Node.js o'rnatish (bir marta)
1. https://nodejs.org saytiga kiring → **LTS** versiyasini yuklab oling.
2. O'rnatuvchini oching → hamma joyda **Next** → **Install**.
3. Tekshirish: **Start** → `cmd` deb yozing → **Command Prompt** ni oching va yozing:
   ```
   node -v
   ```
   `v20...` yoki undan yuqori raqam chiqsa — tayyor.

### 2-qadam. Loyihani joylashtirish
ZIP faylni oching (o'ng tugma → **Extract All**), masalan shu joyga: `C:\Users\SizningIsm\Desktop\eduvision-ai`

### 3-qadam. Terminalni loyiha papkasida ochish
Papkani oching → yuqoridagi manzil qatoriga `cmd` deb yozing → **Enter**.
(yoki: `cd C:\Users\SizningIsm\Desktop\eduvision-ai`)

Keyin kutubxonalarni o'rnating (bir marta, 1–2 daqiqa):
```
npm install
```

### 4-qadam. `.env` faylini yaratish va API kalitni yozish
```
copy .env.example .env
notepad .env
```
Notepad ochiladi. Shu qatorni toping:
```
GEMINI_API_KEY=BU_YERGA_KALITINGIZNI_YOZING
```
va `BU_YERGA_KALITINGIZNI_YOZING` o'rniga **o'z kalitingizni** qo'ying:
```
GEMINI_API_KEY=AQ.xxxxxxxxxxxxxxxxxxxxxxxx
```
- Qo'shtirnoq **qo'ymang**, `=` belgisidan keyin bo'sh joy **qoldirmang**.
- Kalitni bu yerdan oling: https://aistudio.google.com/apikey
- **Ctrl + S** bilan saqlang va Notepad'ni yoping.

⚠️ Agar kalitingizni oldin kimgadir yuborgan yoki chatga yozgan bo'lsangiz — AI Studio'da uni **o'chirib (Delete)**, yangisini yarating.

### 5-qadam. Modelni tanlash va ulanishni tekshirish
```
npm run check
```
Bu buyruq:
1. kalit borligini,
2. sizga ochiq **Gemini modellari ro'yxatini**,
3. tanlangan model bilan **bitta haqiqiy savol-javobni** ko'rsatadi.

Agar `⚠ GEMINI_MODEL ... ro'yxatda yo'q` deb chiqsa — `notepad .env` qilib, `GEMINI_MODEL=` qatoriga ro'yxatdagi nomlardan birini yozing (masalan `gemini-3.5-flash-lite`), saqlang va `npm run check` ni qayta bering.

### 6-qadam. Serverni ishga tushirish
```
npm start
```
Ekranda shunday chiqadi:
```
  EDUVISION AI ishga tushdi
  Brauzerda oching:  http://localhost:3000
  Gemini modeli:     gemini-3.8-flash
  API kaliti:        topildi ✔
```
Brauzerda **http://localhost:3000** ni oching.
❗ `index.html` ni ikki marta bosib ochmang — u holda AI ishlamaydi. Doim `http://localhost:3000` orqali oching.

Serverni to'xtatish: terminalda **Ctrl + C**. Keyingi safar faqat 3- va 6-qadamlar kerak.

---

## ✅ Javob haqiqatan Gemini'dan kelayotganini qanday bilaman?

1. **Yuqori o'ng burchak** yashil: **● Gemini ulangan**.
2. Brauzerda http://localhost:3000/api/health ni oching — `"keyConfigured":true` va model nomi chiqadi (kalitning o'zi chiqmaydi).
3. Javob ustida yashil belgi: **✓ Gemini javobi · model-nomi**.
4. Har bir javobda **terminalda** shunday qator paydo bo'ladi:
   ```
   [tutor] OK  gemini-3.8-flash  4210ms  interaction=v1_ChdP...  (yangi suhbat)
   ```
5. **Xotira testi:** "Kasrlarni qanday qo'shaman?" deb so'rang, keyin faqat **"Tushunmadim, boshqacha tushuntir"** deb yozing. AI kasrlar haqida davom etsa — suhbat xotirasi ishlayapti (terminalda `(davomi)` yozuvi chiqadi).
6. **Tayyor javob emasligini tekshirish:** oldindan tayyorlab bo'lmaydigan savol bering, masalan: *"Amir Temur haqida 6-sinf o'quvchisi uchun 3 ta qiziq fakt ayt"*.

---

## 🧠 Qanday ishlaydi?

- **Fanlar:** Matematika, Ona tili, Ingliz tili, Rus tili, Tarix, Biologiya, Fizika, Kimyo, Geografiya, Informatika, Boshqa.
- **Sinf (1–11)** va **daraja** (Oddiy / O'rta / Chuqur) tanlanadi — Gemini javobni shunga moslaydi.
- Javob doim **o'zbek tilida**: oddiy tushuntirish → qadamlar → misol → o'zini tekshirish savoli → keyingi savol takliflari.
- **Suhbat xotirasi:** Gemini Interactions API'ning `previous_interaction_id` imkoniyati ishlatiladi. **"Yangi suhbat"** tugmasi xotirani tozalaydi. Sahifani yangilasangiz ham yangi suhbat boshlanadi.
- Bepul tarifda suhbat Google serverida **1 kun** saqlanadi; muddati o'tsa, sayt "Yangi suhbat boshlang" deydi.

## 📝 Aqlli test

- **Test yaratish** bosilganda Gemini har safar **yangi** savollar tuzadi (sinfingizga mos, oldingi savollar takrorlanmaydi).
- Natijalar, xatolar tahlili va shaxsiy reja AI savollari bilan ham ishlaydi.
- Gemini ishlamasa, xato sababi ko'rsatiladi va **"Tayyor savollardan test"** tugmasi bilan 32 ta zaxira savoldan test ishlash mumkin.

## ❗ Xatolar va yechimlar

AI ishlamasa **soxta javob ko'rsatilmaydi** — qizil kartochkada sabab va yechim yoziladi:

| Ekrandagi xabar | Sabab | Yechim |
|---|---|---|
| Serverda GEMINI_API_KEY sozlanmagan | `.env` yo'q yoki kalit yozilmagan | 4-qadam, keyin serverni qayta ishga tushiring |
| API kaliti noto'g'ri | Kalit xato/o'chirilgan | AI Studio'dan yangi kalit, `.env` ga yozing |
| Gemini API limiti vaqtincha tugadi | Daqiqalik/kunlik limit | Biroz kuting yoki boshqa model |
| Tanlangan model tarifingizda mavjud emas | Bepul tarifda bu model yopiq | `GEMINI_MODEL` ni o'zgartiring (`npm run check`) |
| Ko'rsatilgan Gemini modeli topilmadi | Model nomi xato | `npm run check` ro'yxatidan nom oling |
| Gemini serveriga ulanib bo'lmadi | Internet / VPN / proksi | Internetni tekshiring |
| EDUVISION serveriga ulanib bo'lmadi | `npm start` yopilgan | Terminalda `npm start` |
| Oldingi suhbat muddati o'tgan | Suhbat Google'da o'chgan | "Yangi suhbat" |

Boshqa muammolar:
- **`npm` topilmadi** → Node.js o'rnatilgandan keyin terminalni yopib, qayta oching.
- **`3000-port band`** → boshqa terminalda server ochiq qolgan. Uni yoping yoki `.env` ga `PORT=3001` yozing.
- `.env` ni o'zgartirgandan keyin har doim serverni **qayta ishga tushiring** (Ctrl + C → `npm start`).

## 🔐 Xavfsizlik

- `.env` fayli `.gitignore` da — GitHub'ga yuklanmaydi. Uni hech kimga yubormang.
- Kalit faqat `server.js` ichida o'qiladi; `/api/health` faqat "kalit bor/yo'q" deydi.
- Bitta kompyuterdan daqiqasiga 20 tadan ortiq savol yuborilmaydi (limitni tejash uchun, `.env` da `MAX_QUESTIONS_PER_MINUTE`).

## 🧪 Dasturchilar uchun

```
npm test        # 19 ta avtomatik test (haqiqiy Gemini'ga murojaat qilmaydi)
npm run dev     # fayl o'zgarsa server o'zi qayta ishga tushadi
```
`POST /api/tutor` — so'rov: `{ question, subject, grade, level, previousInteractionId }`
javob: `{ ok:true, source:"gemini", answer:{title, simple, steps[], example, check:{q,a}, followUps[]}, interactionId, model }`
yoki xato: `{ ok:false, error:{ code, message, hint } }`.
