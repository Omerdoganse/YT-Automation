"""
Tek tuşla BirAdım canlı yayını (dikey / Shorts).

Yaptıkları:
  1) Abone ekranı sunucusunu (sunucu.py) açar (açık değilse).
  2) YouTube'da yeni bir canlı yayın oluşturur (başlık, açıklama, herkese açık, çocuklara özel değil)
     ve kalıcı bir yayın anahtarına bağlar. Yayın, görüntü gelince kendiliğinden başlar,
     OBS'te "Yayını Durdur"a basınca kendiliğinden biter.
  3) OBS'in yayın ayarını bu anahtara ayarlar ve OBS'i yayını başlatarak açar.

Kullanım:  python yayin_ac.py            -> yayını aç
           python yayin_ac.py --kisayol  -> sadece masaüstü kısayolunu oluştur
Gizli bilgiler (yayın anahtarı) profiller/biradim/canli_akis.json içinde durur, paylaşılmaz.
"""
import configparser
import datetime
import glob
import json
import os
import shutil
import socket
import subprocess
import sys
import time

BURASI = os.path.dirname(os.path.abspath(__file__))
KOK = os.path.dirname(BURASI)
PROFIL = os.path.join(KOK, "profiller", "biradim")
TOKEN = os.path.join(PROFIL, "token.json")
AKIS_DOSYA = os.path.join(PROFIL, "canli_akis.json")
LOG = os.path.join(BURASI, "yayin_ac_log.txt")

BASLIK = "BirAdım Canlı 🔴 Abone Ol, Karakterin Ekranda Oynasın! #shorts"
ACIKLAMA = ("Abone ol, karakterin ekrana düşsün ve futbol, voleybol, ip atlama oynasın!\n"
            "Sohbete yaz: !zıpla !dans !konfeti !gel !futbol !voleybol !ip !kırmızı !mavi\n\n"
            "#shorts #canlı #biradım")

OBS_EXE_ADAY = [r"C:\Program Files\obs-studio\bin\64bit\obs64.exe",
                r"C:\Program Files (x86)\obs-studio\bin\64bit\obs64.exe"]


def log(m):
    satir = f"{time.strftime('%H:%M:%S')} {m}"
    print(satir, flush=True)
    try:
        with open(LOG, "a", encoding="utf-8") as f:
            f.write(satir + "\n")
    except OSError:
        pass


def mesaj(baslik, metin, hata=False):
    try:
        import ctypes
        ctypes.windll.user32.MessageBoxW(0, metin, baslik, 0x10 if hata else 0x40)
    except Exception:
        pass


def youtube():
    from google.oauth2.credentials import Credentials
    from google.auth.transport.requests import Request
    from googleapiclient.discovery import build
    if not os.path.exists(TOKEN):
        raise RuntimeError("BirAdım YouTube oturumu yok. Önce Shorts Stüdyo'da BirAdım kanalına 'Bağlan'.")
    creds = Credentials.from_authorized_user_file(TOKEN)
    if not creds.valid and creds.refresh_token:
        creds.refresh(Request())
        with open(TOKEN, "w", encoding="utf-8") as f:
            f.write(creds.to_json())
    return build("youtube", "v3", credentials=creds, cache_discovery=False)


def obs_exe():
    for a in OBS_EXE_ADAY:
        if os.path.exists(a):
            return a
    raise RuntimeError("OBS bulunamadı (C:\\Program Files\\obs-studio).")


def obs_acik_mi():
    try:
        out = subprocess.run(["tasklist", "/FI", "IMAGENAME eq obs64.exe"], capture_output=True, text=True,
                             creationflags=0x08000000).stdout
        return "obs64.exe" in out.lower()
    except Exception:
        return False


def obs_kapat():
    """Açık OBS'i önce nazikçe, olmazsa zorla kapatır (ayarları güvenle yazabilmek için)."""
    for komut, bekle in ((["taskkill", "/IM", "obs64.exe"], 8), (["taskkill", "/F", "/IM", "obs64.exe"], 4)):
        subprocess.run(komut, capture_output=True, creationflags=0x08000000)
        for _ in range(bekle * 2):
            time.sleep(0.5)
            if not obs_acik_mi():
                time.sleep(1)
                return


def sunucu_acik_mi():
    try:
        with socket.create_connection(("127.0.0.1", 8765), timeout=1):
            return True
    except OSError:
        return False


def sunucu_ac():
    if sunucu_acik_mi():
        # her yayında güncel kodla temiz başlasın: eski sunucu penceresini kapat
        subprocess.run(["taskkill", "/T", "/F", "/FI", "WINDOWTITLE eq Canli Yayin Abone Ekrani*"],
                       capture_output=True, creationflags=0x08000000)
        for _ in range(10):
            time.sleep(0.5)
            if not sunucu_acik_mi():
                break
        if sunucu_acik_mi():
            log("Abone ekranı sunucusu zaten açık (yeniden başlatılamadı, mevcut olan kullanılıyor).")
            return
        log("Eski abone ekranı sunucusu kapatıldı.")
    bat = os.path.join(KOK, "canli_yayin_baslat.bat")
    # ayrı, küçültülmüş bir pencerede
    subprocess.Popen(f'start "Canli Yayin Abone Ekrani" /min "{bat}"', shell=True, cwd=KOK)
    for _ in range(20):
        time.sleep(0.5)
        if sunucu_acik_mi():
            log("Abone ekranı sunucusu açıldı.")
            return
    log("Uyarı: sunucu 10 sn içinde açılmadı, yine de devam ediliyor.")


def akis_hazirla(yt):
    """Kalıcı (tekrar kullanılabilir) yayın anahtarı: bir kere oluşturulur, sonra hep aynısı."""
    akis = None
    if os.path.exists(AKIS_DOSYA):
        with open(AKIS_DOSYA, encoding="utf-8") as f:
            akis = json.load(f)
        r = yt.liveStreams().list(part="id", id=akis["id"]).execute()
        if not r.get("items"):
            akis = None
    if not akis:
        r = yt.liveStreams().insert(part="snippet,cdn,contentDetails", body={
            "snippet": {"title": "BirAdım Canlı Ekran (otomatik)"},
            "cdn": {"ingestionType": "rtmp", "resolution": "variable", "frameRate": "variable"},
            "contentDetails": {"isReusable": True}}).execute()
        ing = r["cdn"]["ingestionInfo"]
        akis = {"id": r["id"], "anahtar": ing["streamName"],
                "sunucu": ing.get("rtmpsIngestionAddress") or ing["ingestionAddress"]}
        with open(AKIS_DOSYA, "w", encoding="utf-8") as f:
            json.dump(akis, f, ensure_ascii=False, indent=1)
        log("Kalıcı yayın anahtarı oluşturuldu.")
    return akis


def yayin_olustur(yt, akis):
    # daha önce hazırlanıp hiç başlamamış bir yayın varsa onu kullan (kanalda boşta yayın birikmesin)
    try:
        r = yt.liveBroadcasts().list(part="id,contentDetails,status", broadcastStatus="upcoming",
                                     broadcastType="all", maxResults=25).execute()
        for b in r.get("items", []):
            if b.get("contentDetails", {}).get("boundStreamId") == akis["id"] and \
                    b.get("status", {}).get("lifeCycleStatus") in ("ready", "created"):
                log(f"Hazır bekleyen yayın kullanılıyor: https://youtube.com/watch?v={b['id']}")
                return b["id"]
    except Exception as e:
        log(f"Bekleyen yayın kontrolü atlandı: {e}")
    simdi = datetime.datetime.now(datetime.timezone.utc).isoformat().replace("+00:00", "Z")
    b = yt.liveBroadcasts().insert(part="snippet,status,contentDetails", body={
        "snippet": {"title": BASLIK, "description": ACIKLAMA, "scheduledStartTime": simdi},
        "status": {"privacyStatus": "public", "selfDeclaredMadeForKids": False},
        "contentDetails": {"enableAutoStart": True, "enableAutoStop": True, "enableDvr": True,
                           "latencyPreference": "low"}}).execute()
    yt.liveBroadcasts().bind(id=b["id"], part="id,contentDetails", streamId=akis["id"]).execute()
    log(f"YouTube yayını hazır: https://youtube.com/watch?v={b['id']}")
    return b["id"]


def obs_profil_klasoru():
    kok = os.path.join(os.environ.get("APPDATA", ""), "obs-studio")
    profil = None
    for ini in ("user.ini", "global.ini"):
        yol = os.path.join(kok, ini)
        if os.path.exists(yol):
            cp = configparser.ConfigParser(strict=False, interpolation=None)
            try:
                cp.read(yol, encoding="utf-8-sig")
                profil = cp.get("Basic", "ProfileDir", fallback=None)
            except Exception:
                pass
            if profil:
                break
    profiller = os.path.join(kok, "basic", "profiles")
    if profil and os.path.isdir(os.path.join(profiller, profil)):
        return os.path.join(profiller, profil)
    adaylar = [d for d in glob.glob(os.path.join(profiller, "*")) if os.path.isdir(d)]
    if len(adaylar) == 1:
        return adaylar[0]
    raise RuntimeError("OBS profil klasörü bulunamadı.")


def obs_hesap_baglantisini_kaldir(klasor):
    """OBS'in YouTube hesap bağlantısı açıkken OBS her yayında 'yayın ayarla' penceresi ister ve
    kendiliğinden başlamaz. Bağlantıyı bu profilden kaldırır (yedeği alınır; OBS'ten istenince tekrar bağlanabilir)."""
    ini = os.path.join(klasor, "basic.ini")
    if not os.path.exists(ini):
        return
    with open(ini, encoding="utf-8-sig") as f:
        satirlar = f.read().splitlines()
    log("OBS profil bölümleri: " + ", ".join(x.strip() for x in satirlar if x.strip().startswith("[")))
    yeni, atla, degisti = [], False, False
    for s in satirlar:
        bas = s.strip()
        if bas.startswith("[") and bas.endswith("]"):
            atla = bas.lower() in ("[auth]", "[youtube]")
            degisti = degisti or atla
        if not atla:
            yeni.append(s)
    if degisti:
        yedek = os.path.join(klasor, "basic_yedek_hesap.ini")
        if not os.path.exists(yedek):
            shutil.copy2(ini, yedek)
        with open(ini, "w", encoding="utf-8") as f:
            f.write("\n".join(yeni) + "\n")
        log("OBS'in YouTube hesap bağlantısı bu profilden kaldırıldı (yedek: basic_yedek_hesap.ini).")


def obs_ayarla(akis):
    klasor = obs_profil_klasoru()
    obs_hesap_baglantisini_kaldir(klasor)
    servis = os.path.join(klasor, "service.json")
    yedek = os.path.join(klasor, "service_yedek_hesap.json")
    if os.path.exists(servis) and not os.path.exists(yedek):
        shutil.copy2(servis, yedek)          # eski (hesap bağlantılı) ayarın yedeği
    with open(servis, "w", encoding="utf-8") as f:
        json.dump({"type": "rtmp_custom", "settings": {
            "server": akis["sunucu"], "key": akis["anahtar"], "use_auth": False, "bwtest": False}}, f, indent=4)
    log(f"OBS yayın ayarı güncellendi ({os.path.basename(klasor)}).")


def obs_baslat():
    exe = obs_exe()
    subprocess.Popen([exe, "--startstreaming", "--disable-shutdown-check"], cwd=os.path.dirname(exe))
    log("OBS açıldı, yayın başlıyor…")


def kisayol_yap():
    hedef = os.path.join(KOK, "CANLI_YAYIN_AC.bat")
    ikon = obs_exe() if any(os.path.exists(a) for a in OBS_EXE_ADAY) else ""
    ps = (
        "$m=[Environment]::GetFolderPath('Desktop');"
        "$s=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $m 'BirAdım Canlı Yayın.lnk'));"
        f"$s.TargetPath='{hedef}';$s.WorkingDirectory='{KOK}';"
        "$s.Description='BirAdım canlı yayınını tek tuşla aç';"
        + (f"$s.IconLocation='{ikon},0';" if ikon else "") +
        "$s.Save()")
    subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps],
                   creationflags=0x08000000, check=False)
    log("Masaüstü kısayolu: 'BirAdım Canlı Yayın'")


def main():
    if "--kisayol" in sys.argv:
        kisayol_yap()
        mesaj("BirAdım Canlı Yayın", "Masaüstüne 'BirAdım Canlı Yayın' kısayolu eklendi.")
        return
    log("=== Canlı yayın açılıyor ===")
    if obs_acik_mi():
        log("OBS açık: kapatılıp yeniden açılacak.")
        obs_kapat()
        if obs_acik_mi():
            log("OBS kapanmadı, durduruldu.")
            mesaj("BirAdım Canlı Yayın", "OBS kapatılamadı.\n\nLütfen OBS'i kapatıp kısayola tekrar bas.", hata=True)
            return
    sunucu_ac()
    yt = youtube()
    akis = akis_hazirla(yt)
    yayin_olustur(yt, akis)
    obs_ayarla(akis)
    obs_baslat()
    try:
        kisayol_yap()
    except Exception:
        pass
    log("Hazır. Yayını bitirmek için OBS'te 'Yayını Durdur'a bas.")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        log(f"HATA: {e}")
        mesaj("BirAdım Canlı Yayın - Hata", f"Yayın açılamadı:\n\n{e}", hata=True)
        sys.exit(1)
