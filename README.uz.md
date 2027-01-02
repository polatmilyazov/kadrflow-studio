# KadrFlow Studio · v0.2.1

AI kino va reklama roliklari uchun ochiq kodli, o‘zbekcha, inglizcha va ruscha rejalashtirish dasturi.

[Dasturni ochish](https://polatmilyazov.github.io/kadrflow-studio/)

## Ish tartibi

1. **Loyihalar** — bir nechta film yarating, JSON import qiling va ular orasida almashing. Import eski loyihani almashtirmaydi. Eski v0.1 loyiha bir xil brauzer va sayt manzilida yangi versiyaga ko‘chiriladi; eski saqlash kaliti o‘chirilmaydi.
2. **Loyiha sozlamalari** — film nomi, sifat, format, FPS, til, audio va vizual qoidalarni, Seedance, Kling, HappyWan yoki umumiy prompt rejimini belgilang.
3. **Qahramonlar** — har bir qahramon uchun referens belgisi, yuz, kiyim, ovoz va rekvizit qoidalarini yozing.
4. **Referens va video** — har qahramonga 5 tagacha rasm (har biri 15 MB gacha), har sahnaga 1 ta video (300 MB gacha) biriktiring. Yangi fayllar avvalgi biriktirmalar o‘rniga saqlanadi. Brauzer xotirasi va video formatiga bog‘liq. Asl fayllarni saqlang.
5. **Sahnalar** — davomiylik, lokatsiya, harakat, kamera, dialog, boshlanish va yakun holatlarini belgilang. Dialog matni tayyormi, kutilmoqdami yoki dialog yo‘qligini tanlang.
6. **Uzviylik nazorati** — to‘ldirilmagan maydonlar va qo‘shni sahnalar holati matnlarini tekshiring. Bu avtomatik video tahlili emas, tekshiruvdan o‘tgan sahna avtomatik ravishda tayyor video bo‘lmaydi.
7. **Kredit hisoblash** — platformadan olingan tarifni generatsiya yoki soniya bo‘yicha qo‘lda kiriting. Urinishlar soni va balansga qarab xarajat taxminini ko‘ring.
8. **Xatolar tarixi** — sahnaga bog‘liq muammo, tuzatish, yopish va qayta ochish tarixini qayd eting.
9. **Eksport JSON** — har bir loyiha zaxirasi; **Promptlar to‘plami** — barcha sahnalar promptlari. JSON media fayllarni o‘z ichiga olmaydi.

## Muhim

Dastur video yaratmaydi, AI platformaga avtomatik ulanmaydi va kredit yechmaydi. Model rejimlari prompt yozishga yordam beradi, lekin modelning amaldagi cheklovlari va referens sintaksisini generatsiya platformasida tekshiring. Rasm/video platformasiga referenslarni alohida yuklang. Brauzerdagi ma’lumotlar faqat shu qurilma, profil va sayt manzilida saqlanadi; sayt ma’lumotlari tozalansa yo‘qolishi mumkin. Har bir filmni JSON sifatida eksport qiling va media asl nusxalarini alohida saqlang.

MIT litsenziyasi. Bu Codex for Open Source yoki boshqa dasturga avtomatik qabul qilinishni anglatmaydi.
