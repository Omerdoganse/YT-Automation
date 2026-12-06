# BirAdım · Motion Canvas sürümü (deneme)

Bölüm sahneleri Motion Canvas ile animasyonlu çizilir; ses, karaoke altyazı, rozet ve kapanış eski hattan gelir.

1. `npm install`, sonra `npx vite` (port 9000).
2. `src/zaman.json`: bölümün `sahne/plan.json` dosyasından sahne başlangıç/bitiş ve tetik zamanları
   (`{"sahne":[{"a","b","ts"}]}`; kur.py çalıştırılınca plan.json oluşur).
3. `src/scenes/<bolum>.tsx` sahneler; `src/project.ts` sahneyi seçer. Ortak parçalar `src/lib.tsx`.
4. `python3 arac/render.py output` başsız Chrome'da RENDER'a basar, PNG kareleri `output/project/` altına yazar.
5. Kareler → mp4, kapanış klibi (v99) eklenir, sonra OTOMATIK.md'deki son birleştirme komutu
   (altyazi.ass + ust.png + ses + kapanış sesi) çalıştırılır.
