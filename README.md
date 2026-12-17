# NOVASTRIKE sayti (React practice 2)

NOVASTRIKE — do'stlar bilan brauzerda o'ynaladigan otishma o'yinim. Bu loyihada uning saytini bo'laklarga ajratdim va Bosh sahifaning ikki bo'limini qurdim.

## 1. Saytni bo'laklash

### Sahifalar (Router)

| Sahifa | Manzil | Nima bor |
| --- | --- | --- |
| Bosh sahifa | `/` | O'yin haqida qisqacha, xaritalar, imkoniyatlar |
| Xaritalar | `/xaritalar` | Hamma xaritalar batafsil |
| Skinlar | `/skinlar` | Skinlar va qutilar |
| Qanday o'ynaladi | `/yordam` | Xona ochish, do'st qo'shish |

### Bosh sahifaning bo'limlari (komponentlar)

1. `Navbar` — logotip va menyu
2. `Hero` — sarlavha va "O'ynash" tugmasi
3. **`MapsSection` — xaritalar (qurildi ✅)**
4. **`FeaturesSection` — imkoniyatlar (qurildi ✅)**
5. `Footer` — havolalar

## 2. Promptlar

Har bir prompt 3 qismdan iborat: qaysi bo'lim, bo'lim mazmuni, ma'lumot.

### 1-prompt: Xaritalar bo'limi

> **Qaysi bo'lim:** React (Vite) loyihamda Bosh sahifa uchun `MapsSection` bo'limini qur. Kartochka alohida `MapCard` komponenti bo'lsin.
>
> **Bo'lim mazmuni:** Tepada "Xaritalar" sarlavhasi va "Tanlangan xarita: ..." yozuvi. Pastda 5 ta kartochka yonma-yon. Har birida rangli muqova, xarita nomi, joyi, qisqa matn va "Tanlash" tugmasi. Tugma bosilganda kartochka sariq ramkaga o'tsin, tugma "Tanlandi" bo'lsin. Tanlanganini `useState` bilan saqla.
>
> **Ma'lumot:** `src/data/maps.js` faylida massiv: Qumtepa (cho'l), Bozor (shahar), Gulzor (shahar), Atom (zavod), Qadimiy (xaroba). Maydonlar: `id, name, place, text, color`. Kartochkalarni `map` bilan chiqar, ma'lumotni `props` orqali uzat, `key` uchun `id` ishlat.

### 2-prompt: Imkoniyatlar bo'limi

> **Qaysi bo'lim:** Shu loyihada `MapsSection` ostiga `FeaturesSection` bo'limini qur. Takrorlanadigan qism alohida `FeatureCard` komponenti bo'lsin.
>
> **Bo'lim mazmuni:** "Imkoniyatlar" sarlavhasi, bitta qator izoh va 3 ustunda 6 ta element. Har birida ikonka, nom va bir gaplik tushuntirish.
>
> **Ma'lumot:** `src/data/features.js` faylida massiv: Do'stlar, Party, 43 ta skin, Market, Ovozli chat, Botlar. Maydonlar: `id, icon, title, text`. `map` va `props` bilan chiqar.

## 3. Tuzatuvchi prompt

**AI nimani unutdi:** kompyuterda hammasi joyida edi, lekin telefonda (390px) 5 ta kartochka bir qatorda qolib, sahifa o'ngga chiqib ketdi.

> `App.css` da telefon uchun moslashuv yo'q: 390px ekranda `.maps-grid` sig'mayapti va sahifa yon tomonga suriladi. `@media` qo'sh: 960px dan kichik ekranda ikkala grid 2 ustun, 560px dan kichikda 1 ustun bo'lsin. Komponentlar va ma'lumotlarga tegma.

**Natija:** telefonda kartochkalar ustma-ust turadi, yon tomonga surilish yo'q.

## 4. Qayerda nima bor

```
src/
  App.jsx                        ikki bo'limni yig'adi
  data/maps.js                   xaritalar ma'lumoti
  data/features.js               imkoniyatlar ma'lumoti
  components/MapsSection.jsx     map + useState
  components/MapCard.jsx         karta (props)
  components/FeaturesSection.jsx map
  components/FeatureCard.jsx     karta (props)
```

## 5. Ishga tushirish

```
npm install
npm run dev
```
