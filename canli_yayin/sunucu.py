# -*- coding: utf-8 -*-
"""
Canlı yayın abone ekranı sunucusu
---------------------------------
OBS'te "Tarayıcı Kaynağı" (Browser Source) olarak http://127.0.0.1:8765/ adresini ekle (1920x1080).
Bu program kanalın abone sayısını ve yeni aboneleri YouTube'dan okuyup sayfaya canlı verir.

Kullanım:  python sunucu.py [--profil biradim] [--port 8765] [--hedef 1000]
Deneme:    tarayıcıda http://127.0.0.1:8765/test?ad=Ahmet  -> sahte bir "yeni abone" gösterir
Ayarlar:   http://127.0.0.1:8765/?arkaplan=0   -> arka plansız (saydam), oyun/kamera üstüne bindirmek için

Not: YouTube sadece aboneliklerini herkese açık tutanların ismini verir. Gizli abonelikler sayaçta artar,
ekranda "Yeni bir abone!" olarak görünür.
"""
import argparse
import json
import os
import sys
import threading
import time
import urllib.parse
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))     # YoutubeOtomasyon klasörü
BURASI = os.path.dirname(os.path.abspath(__file__))

ap = argparse.ArgumentParser()
ap.add_argument("--profil", default="biradim")
ap.add_argument("--port", type=int, default=8765)
ap.add_argument("--hedef", type=int, default=0, help="Hedef abone sayısı (0 = otomatik: bir sonraki yuvarlak sayı)")
ap.add_argument("--aralik", type=int, default=8, help="Yeni aboneler kaç saniyede bir sorulsun")
ap.add_argument("--sayi-aralik", type=int, default=60, help="Abone sayısı kaç saniyede bir sorulsun")
ap.add_argument("--sohbet-aralik", type=int, default=15, help="Sohbet kaç saniyede bir okunsun (her okuma 5 kota)")
ap.add_argument("--sohbet", type=int, default=1, help="0 = sohbeti okuma")
ap.add_argument("--gunluk-kota", type=int, default=3000,
                help="Bu ekranın günde harcayabileceği en fazla YouTube kotası (yüklemelere pay kalsın)")
arg = ap.parse_args()

profil_klasoru = os.path.join(KOK, "profiller", arg.profil)
if not os.path.isdir(profil_klasoru) or arg.profil in ("tr", ""):
    profil_klasoru = KOK
TOKEN = os.path.join(profil_klasoru, "token.json")

durum = {"kanal": "", "logo": "", "abone": None, "hedef": arg.hedef, "son": [], "olaylar": [], "seq": 0,
         "hata": "", "guncelleme": 0, "hepsi": [], "sohbet": [], "sohbetSeq": 0, "begeni": None,
         "yayin": "", "kotaHarcanan": 0}
kilit = threading.Lock()
KOTA = {"gun": "", "harcanan": 0}
kota_kilit = threading.Lock()


KOTA_DOSYA = os.path.join(BURASI, "kota_sayac.json")


def _kota_yukle():
    try:
        with open(KOTA_DOSYA, encoding="utf-8") as f:
            k = json.load(f)
        if k.get("gun") == _kota_gunu():
            KOTA.update(k)
    except (OSError, ValueError):
        pass


def kota_harca(n):
    """Günlük harcama dosyada tutulur: sunucu yeniden başlasa da sayaç sıfırlanmaz
    (yoksa her yeniden başlatmada yeni 3000'lik pay açılıp yüklemelerin kotası tükenir)."""
    with kota_kilit:
        if not KOTA["gun"]:
            _kota_yukle()
        if KOTA["gun"] != _kota_gunu():
            KOTA.update(gun=_kota_gunu(), harcanan=0)
        KOTA["harcanan"] += n
        try:
            with open(KOTA_DOSYA, "w", encoding="utf-8") as f:
                json.dump({"gun": KOTA["gun"], "harcanan": KOTA["harcanan"]}, f)
        except OSError:
            pass
        durum["kotaHarcanan"] = KOTA["harcanan"]
        return KOTA["harcanan"]


def kota_bekleme(normal, yavas, cok_yavas):
    h = KOTA["harcanan"] if KOTA["gun"] == _kota_gunu() else 0
    if h >= arg.gunluk_kota:
        return cok_yavas
    if h >= arg.gunluk_kota * 0.8:
        return yavas
    return normal


def log(m):
    satir = f"{time.strftime('%H:%M:%S')} {m}"
    print(satir, flush=True)
    try:
        with open(os.path.join(BURASI, "sunucu_log.txt"), "a", encoding="utf-8") as f:
            f.write(satir + "\n")
    except OSError:
        pass


def servis():
    from google.oauth2.credentials import Credentials
    from google.auth.transport.requests import Request
    from googleapiclient.discovery import build
    if not os.path.exists(TOKEN):
        raise RuntimeError(f"YouTube oturumu yok ({TOKEN}). Önce Shorts Stüdyo'da bu kanala 'Bağlan'.")
    creds = Credentials.from_authorized_user_file(TOKEN)
    if not creds.valid and creds.refresh_token:
        creds.refresh(Request())
        try:
            with open(TOKEN, "w", encoding="utf-8") as f:
                f.write(creds.to_json())
        except OSError:
            pass
    return build("youtube", "v3", credentials=creds, cache_discovery=False)


def olay_ekle(ad, resim="", kanal_id="", gercek=True):
    with kilit:
        durum["seq"] += 1
        o = {"seq": durum["seq"], "ad": ad, "resim": resim, "id": kanal_id, "zaman": time.time(), "gercek": gercek}
        durum["olaylar"] = (durum["olaylar"] + [o])[-30:]
        if ad:
            durum["son"] = ([{"ad": ad, "resim": resim}] + [x for x in durum["son"] if x["ad"] != ad])[:8]
            if not any(x["id"] == kanal_id and kanal_id for x in durum["hepsi"]):
                durum["hepsi"].append({"id": kanal_id or f"t{durum['seq']}", "ad": ad, "resim": resim})
    log(f"Yeni abone: {ad or '(gizli abonelik)'}")


def _kota_gunu():
    # YouTube kotası Pasifik saatiyle gece yarısı sıfırlanır (~UTC-8)
    return time.strftime("%Y-%m-%d", time.gmtime(time.time() - 8 * 3600))


def izle():
    bilinen = None
    sayi = None
    son_sayi_zamani = 0
    dusus_bas = 0
    rekor = None          # görülen en yüksek abone sayısı: sayı oynayıp geri gelirse yeni abone sanılmasın
    bekleyen = []         # isimsiz artışlar: ismi gecikmeli gelebilir, ~45 sn beklenir
    yt = None
    while True:
        try:
            if yt is None:
                yt = servis()
            if time.time() - son_sayi_zamani >= arg.sayi_aralik or bilinen is None:
                r = yt.channels().list(part="snippet,statistics", mine=True).execute()
                kota_harca(1)
                son_sayi_zamani = time.time()
                ch = (r.get("items") or [{}])[0]
                st = ch.get("statistics", {})
                sayi = None if st.get("hiddenSubscriberCount") else int(st.get("subscriberCount", 0))
                with kilit:
                    durum["kanal"] = ch.get("snippet", {}).get("title", "")
                    durum["logo"] = ch.get("snippet", {}).get("thumbnails", {}).get("high", {}).get("url", "")
            kota_harca(1)
            s = yt.subscriptions().list(part="subscriberSnippet", myRecentSubscribers=True, maxResults=50).execute()
            liste = [(i.get("subscriberSnippet", {}).get("channelId", ""),
                      i.get("subscriberSnippet", {}).get("title", ""),
                      i.get("subscriberSnippet", {}).get("thumbnails", {}).get("default", {}).get("url", ""))
                     for i in s.get("items", [])]
            if bilinen is None:
                # açılışta herkese açık tüm aboneleri sayfa sayfa al (karakterler için)
                tum, tok = list(liste), s.get("nextPageToken")
                while tok and len(tum) < 1000:
                    s2 = yt.subscriptions().list(part="subscriberSnippet", myRecentSubscribers=True, maxResults=50,
                                                 pageToken=tok).execute()
                    tum += [(i.get("subscriberSnippet", {}).get("channelId", ""),
                             i.get("subscriberSnippet", {}).get("title", ""),
                             i.get("subscriberSnippet", {}).get("thumbnails", {}).get("default", {}).get("url", ""))
                            for i in s2.get("items", [])]
                    tok = s2.get("nextPageToken")
                with kilit:
                    durum["hepsi"] = [{"id": c, "ad": a, "resim": r} for c, a, r in reversed(tum)]
                bilinen = {x[0] for x in tum}
                with kilit:
                    durum["son"] = [{"ad": a, "resim": rs} for _, a, rs in liste[:8]]
                log(f"Bağlandı: {durum['kanal']} · {sayi} abone · {len(durum['hepsi'])} herkese açık abone karakter olarak yüklendi")
            else:
                yeniler = [x for x in liste if x[0] not in bilinen]
                # API sayısı rekoru kaç geçti (henüz sahibi bilinmeyen artış)
                ileride = (sayi - rekor) if (sayi is not None and rekor is not None and sayi > rekor) else 0
                for cid, ad, rs in reversed(yeniler):
                    bilinen.add(cid)
                    olay_ekle(ad, rs, cid)
                    if bekleyen:
                        bekleyen.pop(0)          # beklenen isimsiz artışın sahibi geldi
                    elif ileride > 0:
                        ileride -= 1             # sayı zaten artmıştı, sahibi bu
                    elif sayi is not None:
                        sayi += 1                # sayaç da hemen artsın (sayı sorgusunu beklemeden)
                        rekor = max(rekor or 0, sayi)
                # sayı arttı ama isim gelmedi: biraz bekle (isim gecikmeli gelebilir)
                for _ in range(max(0, min(5, ileride))):
                    bekleyen.append(time.time())
                # 20 sn içinde isim gelmeyen artış = aboneliğini gizli tutan biri
                while bekleyen and time.time() - bekleyen[0] > 20:
                    bekleyen.pop(0)
                    olay_ekle("", "", "")
            # YouTube sayısı bazen geri oynar: 5 dk'dan kısa düşüşleri ekrana yansıtma
            if sayi is not None and rekor is not None and sayi < rekor:
                if not dusus_bas:
                    dusus_bas = time.time()
                elif time.time() - dusus_bas > 300:
                    rekor, dusus_bas = sayi, 0     # gerçekten abonelikten çıkan olmuş
            else:
                dusus_bas = 0
            with kilit:
                durum["abone"] = max(sayi, rekor) if (sayi is not None and rekor is not None) else sayi
                durum["hata"] = ""
                durum["guncelleme"] = time.time()
            if sayi is not None:
                rekor = sayi if rekor is None else max(rekor, sayi)
        except Exception as e:
            with kilit:
                durum["hata"] = str(e)[:200]
            log(f"[!] {str(e)[:200]}")
            yt = None
        # günlük kota payı dolarsa yavaşla (yüklemeler aynı Google projesini kullanıyor)
        bekle = kota_bekleme(max(5, arg.aralik), max(30, arg.aralik), 300)
        time.sleep(bekle)


def sohbet_izle():
    """Canlı sohbeti okur: komutlar (!zıpla, !futbol ...) ve konuşma balonları için. Ayrıca beğeni sayısı."""
    yt = None
    sohbet_id = video_id = None
    sayfa = None
    son_begeni = 0
    son_kontrol = 0
    while True:
        bekle = 60
        try:
            if yt is None:
                yt = servis()
            # yayın kapatılıp yeniden açılırsa yeni yayını bul (5 dk'da bir kontrol)
            if sohbet_id and time.time() - son_kontrol > 300:
                son_kontrol = time.time()
                kota_harca(1)
                r = yt.liveBroadcasts().list(part="snippet", broadcastStatus="active", broadcastType="all", maxResults=5).execute()
                ids = [x["id"] for x in r.get("items", []) if x.get("snippet", {}).get("liveChatId")]
                if ids and video_id not in ids:
                    log("Yeni yayın bulundu, sohbete geçiliyor")
                    sohbet_id = None
            if not sohbet_id:
                son_kontrol = time.time()
                kota_harca(1)
                r = yt.liveBroadcasts().list(part="snippet", broadcastStatus="active", broadcastType="all",
                                             maxResults=5).execute()
                it = [x for x in r.get("items", []) if x.get("snippet", {}).get("liveChatId")]
                if it:
                    sohbet_id, video_id, sayfa = it[0]["snippet"]["liveChatId"], it[0]["id"], None
                    with kilit:
                        durum["yayin"] = video_id
                    log(f"Sohbet bağlandı: yayın {video_id}")
                else:
                    with kilit:
                        durum["yayin"] = ""
                    time.sleep(kota_bekleme(90, 180, 600))
                    continue
            kota_harca(5)
            istek = dict(liveChatId=sohbet_id, part="snippet,authorDetails", maxResults=200)
            if sayfa:
                istek["pageToken"] = sayfa
            r = yt.liveChatMessages().list(**istek).execute()
            ilk = sayfa is None
            sayfa = r.get("nextPageToken")
            if r.get("offlineAt"):
                log("Sohbet kapandı (yayın bitti), yeni yayın aranıyor")
                sohbet_id = None
                time.sleep(20)
                continue
            if ilk:
                log(f"Sohbet okunuyor ({len(r.get('items', []))} eski mesaj atlandı, {r.get('pollingIntervalMillis')} ms)")
            if not ilk:                                  # açılıştaki eski mesajlar tetiklemesin
                yeni = []
                for m in r.get("items", []):
                    sn, ad = m.get("snippet", {}), m.get("authorDetails", {})
                    metin = sn.get("displayMessage") or sn.get("textMessageDetails", {}).get("messageText", "")
                    if not metin:
                        continue
                    yeni.append({"ad": ad.get("displayName", ""), "id": ad.get("channelId", ""),
                                 "resim": ad.get("profileImageUrl", ""), "metin": metin[:200],
                                 "sahip": bool(ad.get("isChatOwner")), "tur": sn.get("type", "")})
                for y in yeni:
                    log(f"💬 {y['ad']}: {y['metin'][:80]}")
                if yeni:
                    with kilit:
                        for y in yeni:
                            durum["sohbetSeq"] += 1
                            y["seq"] = durum["sohbetSeq"]
                        durum["sohbet"] = (durum["sohbet"] + yeni)[-60:]
            bekle = max(arg.sohbet_aralik, (r.get("pollingIntervalMillis") or 0) / 1000)
            # beğeni sayısı (dakikada bir, 1 kota)
            if time.time() - son_begeni > 60 and video_id:
                son_begeni = time.time()
                kota_harca(1)
                v = yt.videos().list(part="statistics", id=video_id).execute()
                st = (v.get("items") or [{}])[0].get("statistics", {})
                if "likeCount" in st:
                    with kilit:
                        durum["begeni"] = int(st["likeCount"])
        except Exception as e:
            msg = str(e)
            log(f"[sohbet] {msg[:160]}")
            if "liveChatEnded" in msg or "liveChatNotFound" in msg or "forbidden" in msg.lower() or "notFound" in msg:
                sohbet_id = None
            yt = None
            bekle = 30
        time.sleep(kota_bekleme(bekle, max(30, bekle), 300))


class Isleyici(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def gonder(self, kod, tur, veri):
        self.send_response(kod)
        self.send_header("Content-Type", tur)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(veri)

    def do_GET(self):
        u = urllib.parse.urlparse(self.path)
        q = urllib.parse.parse_qs(u.query)
        if u.path in ("/", "/index.html"):
            with open(os.path.join(BURASI, "overlay.html"), "rb") as f:
                return self.gonder(200, "text/html; charset=utf-8", f.read())
        if u.path == "/three.min.js":
            with open(os.path.join(BURASI, "three.min.js"), "rb") as f:
                return self.gonder(200, "application/javascript; charset=utf-8", f.read())
        if u.path == "/durum":
            with kilit:
                return self.gonder(200, "application/json; charset=utf-8",
                                   json.dumps(durum, ensure_ascii=False).encode("utf-8"))
        if u.path == "/test":
            ad = (q.get("ad") or ["Deneme Abonesi"])[0]
            olay_ekle(ad, "", "test", gercek=False)
            with kilit:
                if durum["abone"] is not None and (q.get("say") or ["1"])[0] == "1":
                    durum["abone"] += 1
            return self.gonder(200, "text/plain; charset=utf-8", f"Gösterildi: {ad}".encode("utf-8"))
        if u.path == "/sohbet":                       # deneme: /sohbet?ad=Ali&m=!zıpla
            with kilit:
                durum["sohbetSeq"] += 1
                durum["sohbet"] = (durum["sohbet"] + [{"seq": durum["sohbetSeq"], "ad": (q.get("ad") or ["Deneme"])[0],
                                   "id": (q.get("id") or [""])[0], "resim": "", "metin": (q.get("m") or ["merhaba"])[0],
                                   "sahip": False, "tur": "test"}])[-60:]
            return self.gonder(200, "text/plain; charset=utf-8", b"ok")
        if u.path == "/logo.png":
            for aday in (os.path.join(profil_klasoru, "rozet.png"), os.path.join(KOK, "rozet.png")):
                if os.path.exists(aday):
                    with open(aday, "rb") as f:
                        return self.gonder(200, "image/png", f.read())
        self.gonder(404, "text/plain", b"yok")


if __name__ == "__main__":
    threading.Thread(target=izle, daemon=True).start()
    if arg.sohbet:
        threading.Thread(target=sohbet_izle, daemon=True).start()
    log(f"Canlı yayın ekranı: http://127.0.0.1:{arg.port}/   (profil: {arg.profil})")
    log("OBS > Kaynak ekle > Tarayıcı > bu adres, 1920 x 1080. Kapatmak için bu pencereyi kapat.")
    ThreadingHTTPServer(("127.0.0.1", arg.port), Isleyici).serve_forever()
