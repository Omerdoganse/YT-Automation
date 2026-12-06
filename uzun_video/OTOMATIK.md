# BirAdım · "Psikolojinin En Ünlü Deneyleri" — otomatik bölüm üretimi

Bu dosya, her 2 günde bir çalışan zamanlanmış görevin izleyeceği adımları anlatır.
Kalite çıtası: Bölüm 1-5 (Milgram, Asch, Stanford, Seyirci, Marshmallow). Daha kısa ya da daha özensiz bir bölüm KABUL EDİLMEZ.

## Sabitler
- ElevenLabs ses: `KKeCA7uY2AJH3qyXgvpo` (Eray | Cinematic Turkish Voice), model `eleven_v4`, `generations_count: 1`.
- ElevenLabs flow: `zuMmjibS4gmsHq9l2t19` (bütün üretimler bu flow'a).
- Kelime zamanları: `creative_transcribe_audio` (model `eleven_scribe_v1`, ücretsiz), `connect_from` = konuşma düğümü. Sonucu `creative_get_flow_run_status` ile al; çıktı çok büyükse `words_download_url`'yi curl ile indir.
- Ses ve transcript dosyaları `elevenlabsusercontent.com` üzerinden curl ile indirilebilir.
- PC proje klasörü: `C:\Users\omerd\OneDrive\Desktop\PROJELER\YoutubeOtomasyon` (device_bash'te `~/mnt/PROJELER--YoutubeOtomasyon`). BirAdım profili: `profiller\biradim`.

## Adımlar
1. Depoyu klonla: `git clone https://github.com/Omerdoganse/YT-Automation.git`. Çalışma klasörü: `/home/claude/uzun/`.
   `uzun_video/kur.py` + `uzun_video/sahneler.py` → `/home/claude/uzun/arac/`;
   `uzun_video/shorts/*` → `/home/claude/shorts/`;
   `uzun_video/varliklar/{rozet.png,kapanis_yatay.png,kapanis_sesi.mp3}` → bölüm klasörüne.
   Örnek bölümler: `uzun_video/bolumler/b0X_*/{senaryo_v2.txt,sahne_mod.py}`. Yazmadan önce en az ikisini oku.
2. `account_get_usage` ile krediyi kontrol et. Bölüm + Short ≈ 4.000 kredi. Yetmiyorsa üretme, kullanıcıya bildir.
3. `uzun_video/bolum_listesi.json` → `siradakiler`'in ilki. Bir önceki bölümün sonunda duyurulan konu odur.
4. Araştır: WebSearch ile deneyin tarihini, kişileri, yöntemi ve sayıları doğrula. Sonraki eleştirileri ya da tekrar çalışmalarını bul (her bölümde bir "sürpriz/twist" olmalı). Uydurma rakam kullanma.
5. Senaryo (`senaryo_v2.txt`), yaklaşık 3.000-3.400 karakter, 15-17 paragraf:
   - Sen diliyle, heyecanlı, merak uyandıran anlatım.
   - ElevenLabs v4 etiketleri: [excited] [curious] [dramatically] [whispers] [laughs] [nervous] [softly] [warmly] [gasps].
   - Yapı: kanca sorusu ("…sen ne yapardın?") + "sonunda sürpriz var" → yer/yıl/kişi → düzenek → olanlar → sonuç rakamları → neden → sürpriz (eleştiri/tekrar) → "Peki bu senin hayatında ne işe yarar? Üç şey!" → "Bir: …" / "İki: …" / "Üç: …" (her biri ayrı paragraf) → tek cümlelik kapanış dersi → sıradaki bölüm duyurusu (listedeki bir sonraki konu) + "Kaçırmamak için Bir Adım'ı takip etmeyi unutma!".
   - Paragraflar boş satırla ayrılır. Her paragraf bir sahnedir.
6. Seslendir (tek çekim), mp3'ü `ses_v2.mp3` olarak indir, transcript'i al → `kelimeler_v2.json` (type=word olanlar, etiketler dahil; kur.py etiketleri kendisi atar).
7. GÖRSEL: Motion Canvas (Aralık 2026'dan beri varsayılan; eski PIL yolu yalnızca Motion Canvas çalışmazsa yedek).
   Kit: `uzun_video/mc/` (`src/lib.tsx` ortak bileşenler, `hazirla.py`, `render.cjs`, `birlestir.sh`). Tam örnek: `uzun_video/bolumler/b08_celiski/bolum.tsx` — yazmadan önce BAŞTAN SONA oku.
   - Kurulum (bir kez): `cd uzun_video/mc && npm i`. Sunucu: `nohup npx vite > /tmp/vite.log 2>&1 &` (port 9000).
   - Bölüm klasörüne `bolum.tsx` yaz: `makeScene2D`, her paragraf için ayrı kök düğüm (`yeniKok()` opacity 0 ile başlar, `gec(p, r)` ile geçiş), zamanlama yalnızca `K(paragraf, "kelime", n)` / `P(paragraf)` + `until()` ile.
   - CANLILIK KURALI: ekranda 2–3 saniyeden uzun hiçbir şey kıpırdamadan durmasın. Her cümlede en az bir hareket: düşen/kayan noktalar, sayan sayaçlar, çizilen çizgiler, açılan balonlar, çarpan damgalar, kol sallayan figürler, sırayla beliren öğeler. Sayılar söylendiği anda sayarak gelsin. İlk 5 saniye en çarpıcı kısım.
   - İlk paragrafın son durumu: `baslikKarti(view, N, konu, alt)`. Yazıları y ≤ 360'ta tut (altta altyazı var; tuval merkezli, 1920x1080). Sol üst köşe rozette (ders başlıklarını y≈-370'e koy).
   - `python3 hazirla.py <bölüm klasörü>` (paragraf/kelime sayısını doğrular, `src/bolum.tsx`'i kopyalar) → `npx tsc --noEmit -p .` → `node render.cjs` (~6 dk, "kare N" yazar; HATA çıkarsa düzelt).
   - 12-15 kontrol karesini `output/project/NNNNNN.png`'den ızgara yapıp Read ile BAK: üst üste binen sahne, erken görünen öğe, yazı taşması, bozuk metin geçişi (Txt.text tween'i KULLANMA, eskisini söndür/yenisini getir).
   - `bash birlestir.sh <bölüm klasörü> /mnt/user-data/outputs/BirAdim_BNN_<Ad>.mp4` (kapanış kartı + ses + loudnorm). Bölüm saatleri: `P(p)` değerleri (src/kelimeler.json'daki paragrafın ilk kelimesi).
8. (Yedek PIL yolu) `sahne_mod.py` + `kur.py` — yalnızca Motion Canvas render'ı başarısız olursa; nedenini özete yaz.
9. Kapak 1280x720: solda kalın Inter-Black büyük yazı (beyaz/kırmızı, koyu kontur), altında koyu şeritte konu adı, sağda sahne çizimi, sol altta rozet. Read ile BAK (yazı figürü örtmemeli). → `BirAdim_BNN_<Ad>_kapak.jpg`.
10. Short (≈25-32 sn, MERAK odaklı; cevabı ASLA verme):
    - Ayrı bir seslendirme: kanca sorusu → gerilim → "ama…" → "Ne olduğunu tam bölümde anlattım. Hemen aşağıdaki videoya dokun!"
    - transcribe → `shorts/yap2.py`'a `gizem_karti` dalı ("%??" ya da "???" kilitli kart) + `__main__` dalı ekle. Plan: (başlangıç sn, uzun videodaki kaynak sn, en fazla süre); kaynak pencere sonuç göstermemeli. Son satırlar 'kart'.
    - Örnekler yap2.py'daki milgram, asch, stanford, seyirci, marshmallow dallarında. Kareleri BAK.
11. Teslim: SendUserFile ile uzun video, kapak ve Short (file_uuid'leri al).
    `device_commit_files` ile PC'de `profiller\biradim\uzun\` altına yaz. SONRA `device_bash`'te md5 karşılaştır. Daha önce commit sessizce eski dosyayı yazdı: outputs'ta aynı adlı eski dosya varsa benzersiz ad kullan. Not: file_uuid ile yazılan dosyalara C2PA içerik kimliği eklenir (birkaç KB büyür), md5 bu yüzden farklı çıkabilir; süre/boyut farkı ~6 KB ise sorun yok.
    Başlamadan önce PC'deki `gecmis.json`'a bak: bölüm başka bir oturumda zaten yüklendiyse tekrar üretme.
12. YouTube'a yükleme işi: PC'deki `profiller\biradim\isler.json` (JSON listesi) sonuna ekle; var olan işleri SİLME:
    ```json
    {"is":"uzun_yukle","anahtar":"uzun","dosya":"uzun\\BirAdim_BNN_Ad.mp4","kapak":"uzun\\BirAdim_BNN_Ad_kapak.jpg","yon":"yatay",
     "baslik":"…","aciklama":"…","etiketler":["…"],"yayin":"YYYY-MM-DDT20:00:00+03:00"}
    {"is":"uzun_yukle","dosya":"uzun\\BirAdim_Shorts_ad.mp4","yon":"dikey","baslik":"… #psikoloji #shorts",
     "aciklama":"▶️ Tam bölüm: {UZUN_URL}\n\n…","etiketler":["…"],"yayin":"(ertesi gün)T20:00:00+03:00"}
    ```
    - Uyarı: uygulama işi yayın saatine 20 dakikadan az kala işlerse videoyu hemen herkese açık yayınlar.
    - Uzun video çalışma günü 20:00'de, Short ertesi gün 20:00'de yayınlansın (gizli yüklenir, YouTube o saatte yayınlar).
    - `{UZUN_URL}`, aynı turda önce yüklenen "uzun" anahtarlı videonun adresiyle değişir. İki iş aynı turda sırayla olmalı.
    - Shorts Stüdyo uygulaması açıkken ya da gece görevi çalışırken bu işleri yapar.
    - Dosyayı yazmak için `device_bash` + kısa python (json oku-ekle-yaz). `isler.kilit` varsa birkaç dakika bekle.
13. Açıklama şablonu: konu paragrafı, "⏱️ Bölümler" (plan.json saatleri), seri tanıtımı, "▶️ Serinin diğer bölümleri" (#1-#N listesi), "ℹ️ Bu videonun seslendirmesi ve görselleri yapay zekâ araçlarıyla hazırlanmıştır." ve hashtag'ler. Başlık: "<Merak cümlesi>! <Konu> | Psikolojinin En Ünlü Deneyleri #N".
14. Depoyu güncelle: `uzun_video/bolumler/bNN_*/{senaryo_v2.txt,sahne_mod.py}`, `shorts/yap2.py` ve `bolum_listesi.json` (konuyu yapilanlar'a taşı). `bash guvenlik_kontrol.sh` çalıştır, sonra commit ve push.
15. Kullanıcıya kısa Türkçe özet gönder (SendUserMessage + push bildirimi): konu, süreler, yayın saatleri, harcanan ve kalan kredi.

## Yapma
- Herkese açık yayını hemen yapma; her zaman `yayin` saati ver.
- Var olan YouTube videolarını silme ya da değiştirme. Hesap ve güvenlik ayarlarına dokunma.
- API anahtarı, token ya da gizli bilgiyi depoya koyma.
- Bir adım başarısız olursa (kredi, PC kapalı, yükleme) üretilen dosyaları yine de gönder ve neyin yapılmadığını söyle.
