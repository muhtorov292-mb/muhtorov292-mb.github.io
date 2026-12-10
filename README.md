# Shaxsiy portfolio va rezyume

**Shokirjonov Muhammadyusuf Shokirjon o'g'li** uchun shaxsiy portfolio va rezyume
sayti. Sayt HTML, CSS va JavaScript yordamida, uchta alohida fayl turida
yaratilgan.

## Ranglar va dizayn

- Asosiy fon: `#050b18` (to'q ko'k)
- Asosiy aksent: `#00d4ff` (yorqin moviy)
- Qo'shimcha: `#3b82f6` (ko'k), `#34d399` (yashil holat indikatori)
- Dizayn: glassmorphism, blur effektlari, yumshoq gradient orblar, scroll
  animatsiyalari va mobil qurilmalarga moslashuv.

## Fayllar tuzilishi

```text
.
├── index.html          # Asosiy portfolio sahifasi
├── rezyume.html        # Chop etish / PDF uchun rezyume sahifasi
├── css/
│   ├── style.css       # Asosiy sayt stillari
│   └── rezyume.css     # Rezyume va print stillari
├── js/
│   ├── script.js       # Menyu, animatsiyalar, scroll, aloqa formasi
│   └── rezyume.js      # PDF sifatida saqlash
├── assets/
│   ├── avatar.jpg      # Portret rasmi
│   ├── avatar.svg      # Rasm yuklanmasa ishlatiladigan zaxira
│   └── favicon.svg     # Sayt ikonkasi
└── README.md
```

## Saytni ko'rish

`index.html` faylini brauzerda ochish kifoya. Eng yaxshi natija uchun VS Code
bilan **Live Server** kengaytmasidan foydalanish mumkin.

## O'zgartirish kerak bo'lgan joylar

Hozircha email va telefon ma'lumotlari **namuna** sifatida kiritilgan.
Quyidagi fayllardagi `muhammadyusuf@example.com` va `+998 90 000 00 00`
qiymatlarini o'zingizning haqiqiy ma'lumotlaringiz bilan almashtiring:

- `index.html` — aloqa bo'limi va footer (forma ham shu yerdagi email
  manzilidan foydalanadi)
- `rezyume.html` — aloqa bloki

Telegram: **@Muhammadyusuf_501**
GitHub: **github.com/isroilovmr18-spec**

Email manzil `index.html` dagi birinchi `mailto:` havolasidan avtomatik
olinadi, shuning uchun formani alohida sozlash shart emas.

Portretni almashtirish uchun yangi rasmni `assets/avatar.jpg` nomi bilan
saqlang (kvadrat shakldagi rasm eng yaxshi ko'rinadi).

## Rezyumeni PDF qilish

`rezyume.html` sahifasini oching va **"PDF sifatida saqlash"** tugmasini
bosing. Brauzerning chop etish oynasida **"Save as PDF"** ni tanlang.

## GitHub Pages

Sayt GitHub Pages orqali joylashtirilgan:

- Repozitoriy: **github.com/isroilovmr18-spec/isroilovmr18-spec.github.io**
- Jonli manzil: **https://isroilovmr18-spec.github.io/**

Pages `main` branch ildizidan (`/`) avtomatik yangilanadi. O'zgartirish
kiritgandan so'ng quyidagini bajarish kifoya:

```bash
git add .
git commit -m "Yangilanish"
git push
```

Bir necha daqiqadan keyin sayt yangi holatda ko'rinadi. `.nojekyll` fayli
Jekyll ishlov berishini o'chirib qo'yadi, shuning uchun CSS/JS fayllar
to'g'ridan-to'g'ri yuklanadi.
