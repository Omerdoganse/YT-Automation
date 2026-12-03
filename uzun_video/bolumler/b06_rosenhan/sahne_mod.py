# Bölüm 6 · Rosenhan Deneyi — sahneler
from sahneler import *

TETIK = [[None, "ve"], [None, "Ama"], [None, "Cevabı"], [None, "Gerisi"], [None, "Hepsi", "Yedisine"],
         [None, "Ama", "Ortalama"], [None, '"Hasta,', "Not"], [None, "İlk"], [None, "Bir", "Rosenhan"],
         [None, "Oysa"], [None, "Yıllarca"], [None, "2019'da", "Rosenhan'ın"], [None, "Biri", "Bazı"],
         [None, "ama"], [None, "Üç"], [None, "Birine"], [None, "Bir"], [None, '"Ben'], [None, "Pygmalion"]]

ONLUK = (225, 232, 240)
DOSYA = (232, 210, 160)

def kapi(d, x, y, w=300, h=520, kapali=True):
    d.rectangle((x - w // 2, y - h, x + w // 2, y), fill=(140, 140, 135), outline=MUREKKEP, width=6)
    d.rectangle((x - w // 2 + 60, y - h + 60, x + w // 2 - 60, y - h + 180), fill=(60, 60, 60), outline=MUREKKEP, width=4)
    for i in range(4):
        xx = x - w // 2 + 80 + i * (w - 160) / 3
        d.line([(xx, y - h + 60), (xx, y - h + 180)], fill=(160, 160, 160), width=5)
    d.ellipse((x + w // 2 - 50, y - h // 2 - 15, x + w // 2 - 20, y - h // 2 + 15), fill=ALTIN)

def damga(im, x, y, t, renk=KIRMIZI, boy=60, aci=-12):
    f = F("sans_b", boy)
    tmp = Image.new("RGBA", (10, 10)); w = ImageDraw.Draw(tmp).textlength(t, font=f)
    ov = Image.new("RGBA", (int(w) + 60, boy + 50), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    od.rounded_rectangle((4, 4, ov.width - 4, ov.height - 4), 14, outline=renk, width=8)
    od.text((ov.width // 2, ov.height // 2), t, font=f, fill=renk, anchor="mm")
    ov = ov.rotate(aci, expand=True, resample=Image.BICUBIC)
    im.paste(ov, (int(x - ov.width / 2), int(y - ov.height / 2)), ov)

def hasta(d, x, y, s=1.0, c=MUREKKEP):
    return insan(d, x, y, s, govde_renk=ONLUK, c=c)

def kayit(im, box, satirlar, baslik_=None, vurgu=()):
    d = kart(im, box, fill=(252, 249, 240))
    x0, y0, x1, y1 = box
    if baslik_:
        metin(d, ((x0 + x1) // 2, y0 + 50), baslik_, F("sans_b", 36), GRI)
        d.line([(x0 + 40, y0 + 90), (x1 - 40, y0 + 90)], fill=MUREKKEP, width=3)
    y = y0 + 140
    for i, s in enumerate(satirlar):
        if i in vurgu:
            d.rectangle((x0 + 50, y - 26, x1 - 50, y + 26), fill=(255, 236, 150))
        metin(d, (x0 + 70, y), s, F("serif_i", 40), MUREKKEP, anchor="lm")
        y += 70
    return d

def s0(k):
    im = kagit(); d = ImageDraw.Draw(im)
    kapi(d, 1300, 900)
    if k == 0:
        insan(d, 700, 900, 1.2, kollar="ileri", govde_renk=(200, 225, 205))
        metin(d, (CX, 140), "Tamamen sağlıklısın…", F("serif", 92))
        baloncuk(im, 360, 300, "“Bir ses duyuyorum.”", F("serif_bi", 52), kuyruk="sol")
        return im
    parmaklik_x = 1300
    metin(d, (650, 450), "52", F("sans_b", 300), KIRMIZI)
    metin(d, (650, 660), "GÜN", F("sans_b", 120), KIRMIZI)
    metin(d, (CX, 140), "…ve çıkamıyorsun.", F("serif", 92))
    return im

def s1(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        d = kart(im, (560, 160, 1460, 900), fill=(250, 246, 236))
        metin(d, (1010, 230), "BİLİM DERGİSİ · OCAK 1973", F("serif", 38), GRI)
        d.line([(610, 270), (1410, 270)], fill=MUREKKEP, width=3)
        metin(d, (1010, 380), "Akıl Hastanesinde", F("serif", 84))
        metin(d, (1010, 480), "Sağlıklı Olmak", F("serif", 84), KIRMIZI)
        for i, w in enumerate([700, 640, 680, 600, 660]):
            d.line([(1010 - w // 2, 580 + i * 55), (1010 + w // 2, 580 + i * 55)], fill=ACIK, width=10)
        for i in range(3):
            d.arc((300 - i * 60, 300 - i * 60, 500 + i * 60, 700 + i * 60), 120, 240, fill=KIRMIZI, width=6)
        return im
    metin(d, (CX, 140), "46 yıl sonra…", F("serif_i", 90))
    for i in range(4):
        x = 360 + i * 340
        d = kart(im, (x, 480 - (i % 2) * 40, x + 300, 860 - (i % 2) * 40), fill=DOSYA, golge=i == 0)
        metin(d, (x + 150, 560 - (i % 2) * 40), ["1969", "1971", "1973", "ARŞİV"][i], F("sans_b", 44), MUREKKEP)
    metin(d, (CX, 330), "bir gazeteci arşivleri açtı", F("serif", 70), KIRMIZI)
    return im

def s2(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        d.rectangle((560, 220, 1700, 700), fill=(60, 80, 70), outline=MUREKKEP, width=10)
        metin(d, (1130, 380), "Sağlıklıyı hastadan", F("serif", 80), (240, 240, 230))
        metin(d, (1130, 500), "ayırabilir misin?", F("serif", 80), (240, 240, 230))
        insan(d, 400, 900, 1.3, kollar="ileri", govde_renk=(160, 175, 205))
        metin(d, (400, 960 - 30), "David Rosenhan · Stanford", F("serif", 40))
        return im
    metin(d, (CX, 140), "8 sağlıklı gönüllü, gizlice…", F("serif", 84))
    for i in range(8):
        x = 230 + i * 220
        insan(d, x, 820, 0.75, kollar="ileri", govde_renk=(200, 225, 205) if i else (160, 175, 205))
    for i in range(5):
        kapi(d, 300 + i * 360, 980 - 40, w=120, h=0) if False else None
    d.line([(150, 880), (1870, 880)], fill=GRI, width=4)
    d.polygon([(1870, 860), (1910, 880), (1870, 900)], fill=GRI)
    metin(d, (1010, 920 - 20), "→ psikiyatri hastanelerine", F("serif_i", 44), GRI)
    return im

def s3(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        # kulak
        d.ellipse((260, 260, 640, 820), outline=MUREKKEP, width=12, fill=(245, 215, 190))
        d.arc((340, 360, 560, 720), 300, 120, fill=MUREKKEP, width=10)
        for i, (t, x, y) in enumerate([("BOŞ", 1000, 330), ("ÇUKUR", 1300, 520), ("GÜM", 1000, 730)]):
            metin(d, (x, y), t, F("sans_b", 120), [GRI, KIRMIZI, MUREKKEP][i])
        for i in range(3):
            d.arc((560 + i * 60, 420 - i * 60, 760 + i * 60, 680 + i * 60), 300, 60, fill=GRI, width=5)
        metin(d, (CX, 120), "Tek bir yalan", F("serif_i", 80), GRI)
        return im
    metin(d, (CX, 140), "Gerisi tamamen gerçek", F("serif", 90))
    for i, (t, ok) in enumerate([("“Bir ses duyuyorum.”", False), ("Hayatları", True), ("Aileleri", True), ("İşleri", True)]):
        y = 320 + i * 140
        d = kart(im, (520, y - 55, 1500, y + 55), fill=(253, 238, 232) if not ok else (236, 245, 238), kenar=KIRMIZI if not ok else YESIL, kw=5)
        metin(d, (590, y), t, F("serif", 54), anchor="lm")
        metin(d, (1380, y), "YALAN" if not ok else "✓", F("sans_b", 40), KIRMIZI if not ok else YESIL)
    return im

def s4(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "12 hastane", F("serif", 90))
    for i in range(12):
        r, c = divmod(i, 6)
        x = 300 + c * 284; y = 590 + r * 330
        kapi(d, x, y, w=170, h=280)
        if k >= 1:
            damga(im, x, y - 150, "KABUL", KIRMIZI, 40, -14)
            d = ImageDraw.Draw(im)
    if k >= 2:
        damga(im, CX, 560, "7 × ŞİZOFRENİ", KIRMIZI, 110, -8)
    return im

def s5(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        metin(d, (CX, 130), "İçeride: tamamen normal" if k == 0 else "…ama kimse inanmadı", F("serif", 84), YESIL if k == 0 else KIRMIZI)
        hasta(d, 700, 900, 1.3)
        baloncuk(im, 780, 300, "“Artık ses duymuyorum.\nİyiyim.”", F("serif_i", 50))
        d = ImageDraw.Draw(im)
        if k >= 1:
            for x in (1350, 1600):
                insan(d, x, 900, 1.1, govde_renk=(255, 255, 255))
            metin(d, (1475, 980 - 60), "personel", F("sans_m", 36), GRI)
        return im
    baslik(d, "Hastanede geçen süre", 120)
    for i, (t, v, c) in enumerate([("Ortalama", 19, ALTIN), ("En uzun", 52, KIRMIZI)]):
        x = 560 + i * 900
        d = kart(im, (x - 330, 300, x + 330, 860), fill=(252, 249, 243), kenar=c, kw=6)
        metin(d, (x, 380), t, F("serif_i", 50), GRI)
        metin(d, (x, 590), str(v), F("sans_b", 220), c)
        metin(d, (x, 780), "gün", F("serif", 70))
    return im

def s6(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "Not almak bile…", F("serif", 86))
    hasta(d, 480, 900, 1.2)
    d.rectangle((560, 600, 700, 700), fill=(255, 255, 255), outline=MUREKKEP, width=4)
    for i in range(4):
        d.line([(575, 625 + i * 20), (685, 625 + i * 20)], fill=GRI, width=3)
    metin(d, (480, 980 - 60), "not tutan gönüllü", F("sans_m", 36), GRI)
    if k >= 1:
        kayit(im, (900, 220, 1800, 760), ["Hasta, yazma davranışı", "sergiliyor."], "HEMŞİRE NOTU", vurgu=(0, 1))
    if k >= 2:
        damga(im, 1350, 820, "BELİRTİ?!", KIRMIZI, 80, -10)
    return im

def s7(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 130), "Personel fark etmedi… hastalar etti!", F("serif", 76))
        for x in (300, 480):
            insan(d, x, 880, 1.0, govde_renk=(255, 255, 255), c=GRI)
        metin(d, (390, 940 - 20), "personel", F("sans_m", 34), GRI)
        hasta(d, 1000, 880, 1.1)
        for x in (1350, 1550, 1750):
            hasta(d, x, 880, 0.95)
        baloncuk(im, 1150, 300, "“Sen deli değilsin,\nhastaneyi kontrol ediyorsun!”", F("serif_bi", 46), kuyruk="sol")
        return im
    baslik(d, "Gerçek hastaların sezgisi", 120)
    for i in range(118):
        r, c = divmod(i, 20)
        x = 330 + c * 70; y = 300 + r * 75
        d.ellipse((x - 22, y - 22, x + 22, y + 22), fill=YESIL if i < 35 else ACIK, outline=MUREKKEP, width=2)
    metin(d, (CX, 860), "118 hastadan 35'i fark etti", F("serif", 62), YESIL)
    return im

def s8(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 130), "İlaçlar → tuvalete", F("serif", 90))
        d.ellipse((760, 600, 1260, 820), fill=(240, 240, 245), outline=MUREKKEP, width=8)
        d.ellipse((840, 640, 1180, 780), fill=(170, 200, 230))
        d.rectangle((1160, 360, 1300, 640), fill=(240, 240, 245), outline=MUREKKEP, width=8)
        for i, (x, y) in enumerate([(960, 420), (1020, 500), (930, 560), (1060, 600)]):
            d.rounded_rectangle((x - 22, y - 12, x + 22, y + 12), 10, fill=(255, 255, 255), outline=MUREKKEP, width=3)
        metin(d, (CX, 900), "…kimse fark etmedi", F("serif_i", 56), GRI)
        return im
    insan(d, 520, 900, 1.3, kollar="dur", govde_renk=(120, 110, 100))
    baloncuk(im, 640, 250, "“Bize sahte hasta gönder,\nhepsini yakalarız!”", F("serif_bi", 54), renk=KIRMIZI)
    if k >= 2:
        d = ImageDraw.Draw(im)
        insan(d, 1550, 900, 1.3, govde_renk=(160, 175, 205))
        baloncuk(im, 1300, 620, "“Anlaştık.”", F("serif_i", 52), kuyruk="sag")
    return im

def s9(k):
    im = kagit(); d = ImageDraw.Draw(im)
    baslik(d, "3 ay · 193 yeni hasta", 110)
    for i in range(193):
        r, c = divmod(i, 24)
        x = 230 + c * 66; y = 270 + r * 70
        kirmizi = (i * 37) % 193 < 41
        d.ellipse((x - 13, y - 34, x + 13, y - 8), fill=GRI)
        d.rounded_rectangle((x - 18, y - 6, x + 18, y + 28), 8, fill=KIRMIZI if kirmizi else ACIK)
    metin(d, (CX, 880), "41'i “sahte” diye işaretlendi", F("serif", 56), KIRMIZI)
    if k >= 1:
        ov = Image.new("RGBA", im.size, (245, 239, 228, 225)); im.paste(ov, (0, 0), ov)
        d = ImageDraw.Draw(im)
        metin(d, (CX, 380), "GÖNDERİLEN SAHTE HASTA:", F("sans_b", 80), MUREKKEP)
        metin(d, (CX, 620), "0", F("sans_b", 320), KIRMIZI)
    return im

def s10(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 130), "Bomba etkisi", F("serif", 96))
    for i in range(3):
        x = 260 + i * 120
        d = kart(im, (x, 300 + i * 40, x + 520, 700 + i * 40), fill=(250, 246, 236), golge=i == 0)
        metin(d, (x + 260, 360 + i * 40), "MANŞET", F("serif", 40), GRI)
        metin(d, (x + 260, 450 + i * 40), "Doktorlar kandırıldı!", F("serif", 40), KIRMIZI)
    if k >= 1:
        for i in range(5):
            x = 1150 + i * 120
            c = [KIRMIZI, YESIL, ALTIN, (160, 175, 205), (200, 160, 150)][i]
            d.rounded_rectangle((x, 420, x + 100, 840), 10, fill=c, outline=MUREKKEP, width=4)
        metin(d, (1440, 360), "ders kitaplarında yıllarca", F("serif_i", 46), GRI)
    return im

def s11(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 400), "Ama işin aslı…", F("serif_i", 120))
        metin(d, (CX, 560), "bildiğimiz gibi değilmiş", F("serif", 90), KIRMIZI)
        return im
    if k == 1:
        metin(d, (CX, 130), "2019 · Susannah Cahalan", F("serif", 86))
        d = kart(im, (520, 280, 1500, 860), fill=DOSYA)
        d.rounded_rectangle((520, 230, 900, 300), 16, fill=DOSYA, outline=MUREKKEP, width=5)
        metin(d, (710, 266), "ROSENHAN", F("sans_b", 36), MUREKKEP)
        metin(d, (1010, 560), "KİŞİSEL DOSYALAR", F("sans_b", 80), KIRMIZI)
        return im
    metin(d, (CX, 120), "Rosenhan'ın kendi hastane kaydı", F("serif", 72))
    kayit(im, (360, 220, 1660, 900), ["Aylardır süren intihar düşünceleri", "Kulaklarına bakır tencere koymuş",
                                      "Radyo sinyallerini duyduğunu söylüyor"], "HASTANE KAYDI · 1969", vurgu=(0, 1, 2))
    d = ImageDraw.Draw(im)
    damga(im, 1450, 820, "MAKALEDE YOK", KIRMIZI, 54, -10)
    return im

def s12(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "Kayıp gönüllüler", F("serif", 90))
    for i in range(8):
        x = 260 + i * 215
        varmi = i < 3
        c = MUREKKEP if varmi else ACIK
        insan(d, x, 760, 0.85, govde_renk=(200, 225, 205) if varmi else (236, 230, 220), c=c)
        if i == 0:
            metin(d, (x, 810), "Rosenhan", F("sans_m", 30))
        elif varmi:
            metin(d, (x, 810), "bulundu", F("sans_m", 30), YESIL)
        else:
            metin(d, (x, 810), "?", F("serif", 50), GRI)
    if k >= 1:
        d.line([(500, 360), (790, 700)], fill=KIRMIZI, width=10)
        metin(d, (645, 300), "sonuçlardan çıkarıldı", F("serif_i", 36), KIRMIZI)
    if k >= 2:
        d = kart(im, (360, 850 - 0, 1660, 930), fill=(253, 238, 232), kenar=KIRMIZI, kw=4)
        metin(d, (1010, 890), "“başarılı bir bilimsel sahtekârlık”", F("serif_bi", 46), KIRMIZI)
    return im

def s13(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 250), "Deney sahte olabilir…", F("serif", 90))
    if k == 0:
        metin(d, (CX, 620), "?", F("serif", 280), KIRMIZI)
    if k >= 1:
        hasta(d, 700, 900, 1.2)
        # etiket
        d.line([(700, 520), (980, 420)], fill=MUREKKEP, width=4)
        d.polygon([(980, 360), (1360, 360), (1420, 420), (1360, 480), (980, 480)], fill=(255, 247, 228), outline=MUREKKEP)
        d.line([(980, 360), (1360, 360), (1420, 420), (1360, 480), (980, 480), (980, 360)], fill=MUREKKEP, width=5)
        metin(d, (1180, 420), "ETİKET", F("sans_b", 60), KIRMIZI)
        metin(d, (1300, 680), "…ama soru gerçek:", F("serif_i", 52), GRI)
        metin(d, (1300, 780), "Etiket bakışımızı değiştirir mi?", F("serif", 50), MUREKKEP)
    return im

def s14(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 330), "Peki bu senin hayatında", F("serif", 96))
    metin(d, (CX, 450), "ne işe yarar?", F("serif", 96))
    if k >= 1:
        metin(d, (CX, 660), "3 DERS", F("sans_b", 150), KIRMIZI)
        for i in range(3):
            yildiz(d, CX - 260 + i * 260, 820, 26, ALTIN)
    return im

def s15(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 1, "Etiket gözlüğe dönüşür")
    # gözlük
    for x in (620, 900):
        d.ellipse((x - 120, 400, x + 120, 600), fill=(255, 210, 200), outline=MUREKKEP, width=12)
    d.line([(740, 480), (780, 480)], fill=MUREKKEP, width=10)
    metin(d, (620, 500), "TEMBEL", F("sans_b", 40), KIRMIZI); metin(d, (900, 500), "ZOR", F("sans_b", 40), KIRMIZI)
    if k >= 1:
        insan(d, 1450, 880, 1.1, govde_renk=(200, 225, 205))
        metin(d, (1450, 300), "her davranışı o gözlükle…", F("serif_i", 46), GRI)
    return im

def s16(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 2, "Ünlü olan doğru değildir")
    d = kart(im, (400, 340, 1000, 860), fill=(160, 175, 205))
    metin(d, (700, 600), "ÜNLÜ\nDENEY", F("sans_b", 80), (255, 255, 255))
    if k >= 1:
        d.ellipse((1100, 320, 1440, 660), outline=MUREKKEP, width=16)
        d.line([(1400, 620), (1600, 840)], fill=MUREKKEP, width=30)
        metin(d, (1270, 490), "?", F("serif", 160), KIRMIZI)
        metin(d, (1400, 900 - 10), "ne kadar iyi anlatılırsa, o kadar sorgula", F("serif_i", 40), GRI)
    return im

def s17(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 3, "Kendi etiketini sorgula")
    insan(d, 700, 900, 1.3, govde_renk=(200, 225, 205))
    d.polygon([(640, 520), (800, 520), (800, 600), (640, 600)], fill=(255, 247, 228), outline=MUREKKEP)
    metin(d, (720, 560), "BEN BÖYLEYİM", F("sans_b", 22), KIRMIZI)
    if k >= 1:
        d.polygon([(1050, 430), (1400, 380), (1430, 470), (1080, 520)], fill=(255, 247, 228), outline=MUREKKEP)
        metin(d, (1240, 450), "BEN BÖYLEYİM", F("sans_b", 40), KIRMIZI)
        d.line([(860, 560), (1040, 470)], fill=GRI, width=5); d.polygon([(1040, 450), (1080, 465), (1048, 495)], fill=GRI)
        metin(d, (1240, 640), "belki sadece yapıştırılmış bir etiket", F("serif_i", 44), GRI)
    return im

def s18(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 140), "SIRADAKİ BÖLÜM", F("sans_b", 44), KIRMIZI)
    metin(d, (CX, 240), "Pygmalion Etkisi" if k >= 1 else "“Dahi” öğrenciler?", F("serif", 96 if k >= 1 else 80))
    insan(d, 520, 880, 1.2, govde_renk=(160, 175, 205))
    d.rectangle((640, 400, 1000, 600), fill=(60, 80, 70), outline=MUREKKEP, width=6)
    metin(d, (820, 500), "A+", F("serif", 90), (255, 255, 255))
    for i, x in enumerate([1150, 1350, 1550, 1750]):
        insan(d, x, 880, 0.75, govde_renk=(240, 200, 120))
        if i in (0, 2):
            yildiz(d, x, 560, 30, ALTIN)
    return im

SAHNELER = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18]
