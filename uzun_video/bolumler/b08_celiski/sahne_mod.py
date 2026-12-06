# Bölüm 8 · Bilişsel Çelişki (Festinger & Carlsmith, 1959) — sahneler
from sahneler import *

TETIK = [[None, "Peki", "Cevap"], [None, "Psikolog"], [None, "Sonra"], [None, "Araştırmacı", "Üstelik"],
         [None, "Bazılarına", "Bir"], [None, "Eksi"], [None, "Yirmi", "Ama"], [None, "Festinger", "Kafanda"],
         [None, "Ama", "O"], [None, "Sigarayı"], [None, "1967'de", "İnsanlar"], [None, "On", "Beklenen"],
         [None, "Ama"], [None, "Üç"], [None, "Bir"], [None, '"Yanılmışım"'], [None, "İstediğin"],
         [None, "davranışlarımız"], [None, "Görünmez"]]

OGRENCI = (200, 225, 205)
ARASTIRMACI = (255, 255, 255)
OYUNCU = (225, 190, 200)
YESIL_ACIK = (236, 245, 238)
KIRMIZI_ACIK = (253, 238, 232)
ALTIN_ACIK = (255, 244, 220)
TAHTA = (140, 100, 70)

def damga(im, x, y, t, renk=KIRMIZI, boy=60, aci=-12):
    f = F("sans_b", boy)
    tmp = Image.new("RGBA", (10, 10)); w = ImageDraw.Draw(tmp).textlength(t, font=f)
    ov = Image.new("RGBA", (int(w) + 60, boy + 50), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    od.rounded_rectangle((4, 4, ov.width - 4, ov.height - 4), 14, outline=renk, width=8)
    od.text((ov.width // 2, ov.height // 2), t, font=f, fill=renk, anchor="mm")
    ov = ov.rotate(aci, expand=True, resample=Image.BICUBIC)
    im.paste(ov, (int(x - ov.width / 2), int(y - ov.height / 2)), ov)

def para(im, x, y, t, renk, zemin, w=340, h=220):
    d = kart(im, (x - w // 2, y - h // 2, x + w // 2, y + h // 2), fill=zemin, kenar=renk, kw=7)
    metin(d, (x, y), t, F("sans_b", int(h * 0.45)), renk)
    return d

def makaralar(d, x, y, n=12, s=1.0):
    d.rounded_rectangle((x - 20, y - 20, x + 6 * 70 * s + 20, y + 2 * 80 * s + 10), 14, fill=TAHTA, outline=MUREKKEP, width=5)
    for i in range(n):
        r, c = divmod(i, 6)
        cx = x + 35 * s + c * 70 * s; cy = y + 40 * s + r * 80 * s
        d.ellipse((cx - 26 * s, cy - 26 * s, cx + 26 * s, cy + 26 * s), fill=(235, 225, 205), outline=MUREKKEP, width=4)
        d.ellipse((cx - 8 * s, cy - 8 * s, cx + 8 * s, cy + 8 * s), fill=MUREKKEP)

def civi_tahtasi(d, x0, y0, s=1.0, cevir=0):
    d.rounded_rectangle((x0, y0, x0 + 8 * 70 * s + 30, y0 + 6 * 70 * s + 30), 16, fill=TAHTA, outline=MUREKKEP, width=6)
    for i in range(48):
        r, c = divmod(i, 8)
        cx = x0 + 50 * s + c * 70 * s; cy = y0 + 50 * s + r * 70 * s
        e = 20 * s
        if i < cevir:
            d.polygon([(cx, cy - e * 1.3), (cx + e * 1.3, cy), (cx, cy + e * 1.3), (cx - e * 1.3, cy)], fill=ALTIN, outline=MUREKKEP)
        else:
            d.rectangle((cx - e, cy - e, cx + e, cy + e), fill=(235, 225, 205), outline=MUREKKEP, width=3)

def saat_ikon(d, x, y, r=70, t="30 dk"):
    d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 252, 246), outline=MUREKKEP, width=7)
    d.line([(x, y), (x, y - r + 18)], fill=MUREKKEP, width=7)
    d.line([(x, y), (x, y + r - 22)], fill=KIRMIZI, width=7)
    metin(d, (x, y + r + 45), t, F("sans_b", 44), KIRMIZI)

def s0(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 2:
        metin(d, (CX, 120), "PSİKOLOJİNİN EN ÜNLÜ DENEYLERİ", F("sans_b", 40), KIRMIZI)
        metin(d, (CX, 205), "Bölüm 8 · Bilişsel Çelişki", F("serif", 92))
        cizgi_alt(d, CX, 272, 760)
        insan(d, 620, 880, 1.2, govde_renk=OGRENCI)
        baloncuk(im, 700, 380, "“Çok eğlenceliydi!”", F("serif_bi", 52), kuyruk="sol")
        para(im, 1350, 560, "1 $", YESIL, YESIL_ACIK, 260, 170)
        para(im, 1660, 560, "20 $", ALTIN, ALTIN_ACIK, 260, 170)
        d = ImageDraw.Draw(im)
        metin(d, (CX, 930), "Leon Festinger & James Carlsmith · 1959", F("serif_i", 44), GRI)
        return im
    if k == 0:
        metin(d, (CX, 130), "Dünyanın en sıkıcı işi…", F("serif", 88))
        insan(d, 460, 900, 1.3, govde_renk=OGRENCI)
        metin(d, (580, 470), "z z z", F("serif_i", 56), GRI)
        makaralar(d, 760, 600, 12, 1.2)
        return im
    metin(d, (CX, 130), "Kim kendi yalanına inanır?", F("serif", 88), KIRMIZI)
    para(im, 620, 520, "1 $", YESIL, YESIL_ACIK)
    para(im, 1400, 520, "20 $", ALTIN, ALTIN_ACIK)
    d = ImageDraw.Draw(im)
    metin(d, (CX, 520), "?", F("serif", 220), KIRMIZI)
    metin(d, (CX, 820), "bir dolar alan mı, yirmi dolar alan mı?", F("serif_i", 52), GRI)
    return im

def s1(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 150), "Stanford Üniversitesi · 1959", F("serif", 88))
        metin(d, (CX, 560), "1959", F("sans_b", 300), KIRMIZI)
        return im
    metin(d, (CX, 110), "71 erkek öğrenci davet ediliyor", F("serif", 80))
    for x, ad, alt in [(330, "Leon Festinger", "psikolog"), (720, "James Carlsmith", "öğrencisi")]:
        insan(d, x, 860, 1.2, kollar="ileri" if x < 500 else "asagi", govde_renk=ARASTIRMACI)
        metin(d, (x, 450), ad, F("serif", 44))
        metin(d, (x, 500), alt, F("serif_i", 36), GRI)
    for i in range(71):
        r, c = divmod(i, 12)
        x = 1030 + c * 70; y = 330 + r * 90
        d.ellipse((x - 12, y - 32, x + 12, y - 8), fill=GRI)
        d.rounded_rectangle((x - 16, y - 6, x + 16, y + 26), 8, fill=OGRENCI, outline=MUREKKEP, width=2)
    d = kart(im, (1080, 820, 1820, 900), fill=(252, 249, 243))
    metin(d, (1450, 860), "Deneyin adı: “Performans ölçümü”", F("serif_i", 40))
    return im

def s2(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 110), "Saf bir işkence!", F("serif", 88))
    makaralar(d, 200, 360, 12, 1.0)
    metin(d, (420, 620), "makaraları diz, boşalt, yeniden diz", F("serif_i", 36), GRI, anchor="mm")
    saat_ikon(d, 420, 760, 60)
    if k >= 1:
        civi_tahtasi(d, 1000, 260, 1.0, cevir=19)
        metin(d, (1295, 780), "48 çivi · her biri çeyrek tur", F("serif_i", 40), GRI)
        saat_ikon(d, 1700, 760, 60)
    return im

def s3(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 120), "Asıl deney şimdi başlıyor", F("serif", 84))
        insan(d, 600, 900, 1.3, govde_renk=OGRENCI)
        insan(d, 1050, 900, 1.3, kollar="ileri", govde_renk=ARASTIRMACI)
        metin(d, (1050, 960 - 40), "araştırmacı", F("sans_m", 34), GRI)
        baloncuk(im, 1150, 300, "“Bize bir iyilik\nyapar mısın?”", F("serif_bi", 52), kuyruk="sol")
        return im
    metin(d, (CX, 110), "Dışarıda bekleyen kişiye…", F("serif", 80))
    insan(d, 520, 900, 1.3, kollar="ileri", govde_renk=OGRENCI)
    insan(d, 1400, 900, 1.3, govde_renk=OYUNCU)
    baloncuk(im, 560, 270, "“Çok eğlenceli\nve ilginç!”", F("serif_bi", 58), kuyruk="sol")
    d = ImageDraw.Draw(im)
    damga(im, 860, 640, "YALAN", KIRMIZI, 64, 10)
    if k >= 2:
        damga(im, 1400, 420, "OYUNCU", MUREKKEP, 56, -10)
    return im

def s4(k):
    im = kagit(); d = ImageDraw.Draw(im)
    baslik(d, "Karşılığında…", 120)
    para(im, 420, 500, "1 $", YESIL, YESIL_ACIK, 420, 260)
    d = ImageDraw.Draw(im); metin(d, (420, 700), "bazılarına", F("serif_i", 48), GRI)
    if k >= 1:
        para(im, 1010, 500, "20 $", ALTIN, ALTIN_ACIK, 420, 260)
        d = ImageDraw.Draw(im)
        metin(d, (1010, 700), "bazılarına", F("serif_i", 48), GRI)
        metin(d, (1010, 770), "(o yıllarda ciddi bir para)", F("serif_i", 36), GRI)
    if k >= 2:
        para(im, 1600, 500, "0 $", GRI, (245, 242, 236), 420, 260)
        d = ImageDraw.Draw(im)
        metin(d, (1600, 700), "kontrol grubu", F("serif_i", 48), GRI)
        metin(d, (1600, 770), "yalan yok", F("serif_i", 36), GRI)
    return im

def olcek(d, y=560, x0=260, x1=1760):
    d.line([(x0, y), (x1, y)], fill=MUREKKEP, width=6)
    for v in range(-5, 6):
        x = x0 + (v + 5) * (x1 - x0) / 10
        d.line([(x, y - 18), (x, y + 18)], fill=MUREKKEP, width=4)
        metin(d, (x, y + 60), ("+" if v > 0 else "") + str(v).replace("-", "−"), F("sans_b", 38), KIRMIZI if v < 0 else (YESIL if v > 0 else MUREKKEP))
    metin(d, (x0, y + 130), "çok sıkıcı", F("serif_i", 38), GRI)
    metin(d, (x1, y + 130), "çok zevkli", F("serif_i", 38), GRI)

def olcek_x(v, x0=260, x1=1760):
    return x0 + (v + 5) * (x1 - x0) / 10

def s5(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 170), "“Bu iş gerçekten", F("serif_bi", 90))
    metin(d, (CX, 290), "ne kadar zevkliydi?”", F("serif_bi", 90))
    if k >= 1:
        olcek(d, 600)
    return im

def isaret(d, v, t, renk, y=560, yukari=True, satir2=None):
    x = olcek_x(v)
    yy = y - 150 if yukari else y + 220
    d.line([(x, y - 30 if yukari else y + 30), (x, yy + (40 if yukari else -40))], fill=renk, width=6)
    d.ellipse((x - 18, y - 18, x + 18, y + 18), fill=renk, outline=MUREKKEP, width=3)
    metin(d, (x, yy), t, F("sans_b", 48), renk)
    if satir2:
        metin(d, (x, yy - 60 if yukari else yy + 55), satir2, F("serif_i", 38), GRI)

def s6(k):
    im = kagit(); d = ImageDraw.Draw(im)
    baslik(d, "Sonuç: tam tersi!", 110)
    olcek(d, 560)
    if k >= 1:
        isaret(d, -0.45, "Kontrol", GRI, yukari=True)
        isaret(d, -0.2, "20 $", ALTIN, yukari=False, satir2="neredeyse aynı")
    if k >= 2:
        isaret(d, 1.35, "1 $ · +1,35", YESIL, yukari=True)
    return im

def kafa(d, x, y, r=170):
    d.ellipse((x - r, y - r, x + r, y + r), fill=(250, 235, 215), outline=MUREKKEP, width=8)

def s7(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 480), "Neden?", F("serif", 200), KIRMIZI)
        return im
    metin(d, (CX, 120), "Bilişsel Çelişki", F("serif", 100), KIRMIZI)
    if k == 1:
        insan(d, CX, 900, 1.4, kollar="ileri", govde_renk=ARASTIRMACI)
        metin(d, (CX, 380), "Leon Festinger", F("serif", 56))
        return im
    kafa(d, CX, 640, 170)
    baloncuk(im, 260, 300, "“Bu iş sıkıcıydı.”", F("serif_bi", 54), kuyruk="sag")
    baloncuk(im, 1250, 300, "“Ben ona eğlenceli dedim.”", F("serif_bi", 54), kuyruk="sol")
    d = ImageDraw.Draw(im)
    simsek(d, CX - 30, 520, 1.6, KIRMIZI)
    metin(d, (CX, 880), "iki düşünce çatışınca → rahatsızlık", F("serif_i", 46), GRI)
    return im

def s8(k):
    im = kagit(); d = ImageDraw.Draw(im)
    insan(d, 450, 900, 1.25, govde_renk=OGRENCI)
    para(im, 450, 330, "20 $", ALTIN, ALTIN_ACIK, 240, 150)
    d = ImageDraw.Draw(im)
    baloncuk(im, 560, 420, "“Para için yaptım.”", F("serif_bi", 48), kuyruk="sol")
    d = ImageDraw.Draw(im)
    metin(d, (450, 960 - 40), "kolay bahane", F("sans_m", 34), YESIL)
    if k >= 1:
        insan(d, 1650, 900, 1.25, govde_renk=OGRENCI)
        para(im, 1650, 330, "1 $", YESIL, YESIL_ACIK, 240, 150)
        d = ImageDraw.Draw(im)
        metin(d, (1650, 960 - 40), "bahane yetmez", F("sans_m", 34), KIRMIZI)
    if k >= 2:
        baloncuk(im, 1060, 450, "“Belki de iş o kadar\nkötü değildi…”", F("serif_bi", 46), kuyruk="sag")
    return im

def s9(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "En çok anlatılan deneylerden biri", F("serif", 80))
    if k == 0:
        for i in range(6):
            x = 560 + i * 150
            c = [KIRMIZI, YESIL, ALTIN, (160, 175, 205), (200, 160, 150), GRI][i]
            d.rounded_rectangle((x, 380, x + 120, 860), 10, fill=c, outline=MUREKKEP, width=4)
            d.line([(x + 20, 440), (x + 100, 440)], fill=(255, 255, 255), width=5)
        return im
    for i, (t, c) in enumerate([("Sigarayı\nbırakamayan", KIRMIZI), ("Pahalı alışveriş,\npişmanlık", ALTIN), ("Hatasını kabul\nedemeyen", (110, 120, 160))]):
        x = 380 + i * 630
        d = kart(im, (x - 260, 300, x + 260, 760), fill=(252, 249, 243), kenar=c, kw=6)
        if i == 0:
            d.rounded_rectangle((x - 150, 420, x + 130, 460), 8, fill=(255, 255, 255), outline=MUREKKEP, width=4)
            d.rectangle((x + 90, 420, x + 130, 460), fill=ALTIN)
            for j in range(3):
                d.arc((x + 120 + j * 10, 340 - j * 20, x + 170 + j * 10, 420 - j * 20), 200, 340, fill=GRI, width=4)
        elif i == 1:
            d.rounded_rectangle((x - 90, 380, x + 90, 520), 14, fill=ALTIN_ACIK, outline=MUREKKEP, width=5)
            d.arc((x - 50, 340, x + 50, 420), 180, 360, fill=MUREKKEP, width=6)
            metin(d, (x, 455), "$$$", F("sans_b", 48), ALTIN)
        else:
            metin(d, (x, 450), "✗", F("sans_b", 110), KIRMIZI)
        metin(d, (x, 640), t, F("serif", 46), align="center")
    return im

def s10(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 430), "Ama dur!", F("serif", 170), KIRMIZI)
        metin(d, (CX, 620), "Hikâye burada bitmiyor…", F("serif_i", 80))
        return im
    metin(d, (CX, 110), "1967 · Daryl Bem: başka bir açıklama", F("serif", 74))
    insan(d, 380, 900, 1.3, kollar="ileri", govde_renk=ARASTIRMACI)
    metin(d, (380, 960 - 40), "Daryl Bem", F("sans_m", 34), GRI)
    if k == 1:
        d = kart(im, (700, 330, 1780, 760), fill=(252, 249, 243))
        metin(d, (1240, 460), "Belki kimse", F("serif", 70))
        metin(d, (1240, 560), "rahatsızlık hissetmedi…", F("serif", 70), KIRMIZI)
        return im
    d = kart(im, (680, 300, 1180, 560), fill=YESIL_ACIK, kenar=YESIL, kw=5)
    metin(d, (930, 370), "Davranışım:", F("serif_i", 40), GRI)
    metin(d, (930, 460), "1 $'a “eğlenceli” dedim", F("serif", 36))
    d.line([(1200, 430), (1330, 430)], fill=MUREKKEP, width=8); d.polygon([(1330, 405), (1370, 430), (1330, 455)], fill=MUREKKEP)
    d = kart(im, (1390, 300, 1890, 560), fill=ALTIN_ACIK, kenar=ALTIN, kw=5)
    metin(d, (1640, 370), "Sonuç:", F("serif_i", 40), GRI)
    metin(d, (1640, 460), "“Demek ki sevmişim.”", F("serif_bi", 40))
    metin(d, (1285, 700), "kendi davranışına bakıp karar vermek", F("serif_i", 46), GRI)
    return im

def s11(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 110), "2024 · dev tekrar çalışması", F("serif", 84))
    for i in range(39):
        r, c = divmod(i, 13)
        x = 260 + c * 125; y = 300 + r * 140
        d.rounded_rectangle((x - 40, y - 30, x + 40, y + 40), 8, fill=(255, 255, 255), outline=MUREKKEP, width=3)
        d.polygon([(x - 50, y - 28), (x, y - 62), (x + 50, y - 28)], fill=(160, 175, 205), outline=MUREKKEP)
        d.rectangle((x - 10, y + 10, x + 10, y + 40), fill=GRI)
    for i, (t, v) in enumerate([("ülke", "19"), ("laboratuvar", "39"), ("kişi", "≈5.000")]):
        if k < 1: break
        x = 480 + i * 530
        metin(d, (x, 760), v, F("sans_b", 90), KIRMIZI)
        metin(d, (x, 840), t, F("serif_i", 44), GRI)
    if k >= 2:
        ov = Image.new("RGBA", im.size, (245, 239, 228, 215)); im.paste(ov, (0, 0), ov)
        d = ImageDraw.Draw(im)
        metin(d, (CX, 380), "Beklenen çelişki etkisi…", F("serif", 90))
        damga(im, CX, 600, "ÇIKMADI", KIRMIZI, 150, -6)
    return im

def s12(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 120), "Tek bir ünlü deneye fazla güvenme", F("serif", 76))
        d = kart(im, (560, 300, 1140, 820), fill=(160, 175, 205))
        metin(d, (850, 560), "ÜNLÜ\nDENEY", F("sans_b", 90), (255, 255, 255), align="center")
        d.ellipse((1180, 320, 1500, 640), outline=MUREKKEP, width=16)
        d.line([(1460, 600), (1640, 800)], fill=MUREKKEP, width=30)
        metin(d, (1340, 480), "?", F("serif", 150), KIRMIZI)
        return im
    metin(d, (CX, 120), "Ama kendimize hikâye anlatırız", F("serif", 80))
    insan(d, 600, 900, 1.35, govde_renk=OGRENCI)
    d.ellipse((760, 260, 1500, 560), fill=(255, 252, 246), outline=MUREKKEP, width=5)
    for (bx, by, r) in [(700, 640, 16), (735, 590, 24)]:
        d.ellipse((bx - r, by - r, bx + r, by + r), fill=(255, 252, 246), outline=MUREKKEP, width=4)
    metin(d, (1130, 370), "“Aslında ben bunu", F("serif_bi", 52))
    metin(d, (1130, 450), "zaten istiyordum.”", F("serif_bi", 52))
    metin(d, (1300, 780), "yaptığını haklı çıkarmak için düşünceni değiştirmek", F("serif_i", 40), GRI)
    return im

def s13(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 330), "Peki bu senin hayatında", F("serif", 96))
    metin(d, (CX, 450), "ne işe yarar?", F("serif", 96))
    if k >= 1:
        metin(d, (CX, 660), "3 DERS", F("sans_b", 150), KIRMIZI)
        for i in range(3):
            yildiz(d, CX - 260 + i * 260, 820, 26, ALTIN)
    return im

def s14(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 1, "“Zaten seviyorum” demeden önce dur")
    insan(d, 480, 900, 1.3, govde_renk=OGRENCI)
    baloncuk(im, 560, 300, "“Zaten seviyorum!”", F("serif_bi", 54), kuyruk="sol")
    d = ImageDraw.Draw(im)
    if k >= 1:
        for i, (t, c) in enumerate([("emek", ALTIN), ("para", YESIL)]):
            x = 1180 + i * 300
            d.ellipse((x - 110, 480, x + 110, 700), fill=(252, 249, 243), outline=c, width=8)
            metin(d, (x, 590), t, F("sans_b", 52), c)
        metin(d, (1330, 820), "→ sırf bu yüzden savunuyor olabilirsin", F("serif_i", 42), GRI)
    return im

def s15(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 2, "Hatanı kabul etmek seni küçültmez")
    insan(d, 620, 900, 1.4, kollar="yukari", govde_renk=OGRENCI)
    if k >= 1:
        baloncuk(im, 720, 330, "“Yanılmışım.”", F("serif_bi", 64), kuyruk="sol")
        d = ImageDraw.Draw(im)
        d = kart(im, (1260, 560, 1840, 760), fill=YESIL_ACIK, kenar=YESIL, kw=5)
        metin(d, (1550, 620), "kendini kandırmaktan", F("serif", 40))
        metin(d, (1550, 690), "çok daha ucuz", F("serif", 48), YESIL)
    return im

def s16(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 3, "Küçük adımlar fikrini değiştirir")
    for i in range(6):
        x = 260 + i * 160; y = 900 - (i + 1) * 70
        d.rectangle((x, y, x + 160, 900), fill=(230, 205, 150) if i < 3 else ALTIN, outline=MUREKKEP, width=4)
    insan(d, 340, 830, 0.8, govde_renk=OGRENCI)
    if k >= 1:
        metin(d, (1600, 420), "küçük davranış", F("serif", 52), ALTIN)
        metin(d, (1600, 500), "↓", F("sans_b", 70), MUREKKEP)
        metin(d, (1600, 590), "zihin uyum sağlar", F("serif", 52), YESIL)
    return im

def s17(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 200), "Bazen düşüncelerimiz", F("serif", 84))
    metin(d, (CX, 300), "davranışlarımızı değil…", F("serif", 84))
    if k >= 1:
        for x, t, c in [(560, "DAVRANIŞ", KIRMIZI), (1460, "DÜŞÜNCE", YESIL)]:
            d = kart(im, (x - 260, 520, x + 260, 700), fill=(252, 249, 243), kenar=c, kw=7)
            metin(d, (x, 610), t, F("sans_b", 64), c)
        d.line([(840, 610), (1160, 610)], fill=MUREKKEP, width=10)
        d.polygon([(1160, 580), (1200, 610), (1160, 640)], fill=MUREKKEP)
        metin(d, (CX, 820), "…davranışlarımız düşüncelerimizi belirler", F("serif_i", 54), KIRMIZI)
    return im

def goril(d, x, y, s=1.0):
    c = (70, 60, 55)
    d.ellipse((x - 110 * s, y - 330 * s, x + 110 * s, y - 60 * s), fill=c)
    d.ellipse((x - 60 * s, y - 430 * s, x + 60 * s, y - 310 * s), fill=c)
    d.ellipse((x - 35 * s, y - 390 * s, x + 35 * s, y - 340 * s), fill=(150, 130, 120))
    d.line([(x - 100 * s, y - 280 * s), (x - 170 * s, y - 60 * s)], fill=c, width=int(40 * s))
    d.line([(x + 100 * s, y - 280 * s), (x + 170 * s, y - 60 * s)], fill=c, width=int(40 * s))
    d.line([(x - 50 * s, y - 80 * s), (x - 70 * s, y)], fill=c, width=int(45 * s))
    d.line([(x + 50 * s, y - 80 * s), (x + 70 * s, y)], fill=c, width=int(45 * s))

def s18(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 140), "SIRADAKİ BÖLÜM", F("sans_b", 44), KIRMIZI)
    metin(d, (CX, 240), "Görünmez Goril" if k >= 1 else "Pasları say!", F("serif", 96))
    for i, x in enumerate([380, 640, 1380, 1640]):
        insan(d, x, 900, 1.0, kollar="ileri" if i % 2 == 0 else "asagi", govde_renk=(255, 255, 255) if i < 2 else (90, 90, 90))
    d.ellipse((480, 560, 540, 620), fill=ALTIN, outline=MUREKKEP, width=4)
    d.line([(540, 590), (620, 590)], fill=GRI, width=3)
    if k >= 1:
        goril(d, CX, 900, 1.0)
        metin(d, (CX, 380), "?", F("serif", 100), KIRMIZI)
    return im

SAHNELER = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18]
