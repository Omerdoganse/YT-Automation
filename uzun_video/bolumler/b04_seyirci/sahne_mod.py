# Bölüm 4 · Seyirci Etkisi (tam bölüm) — sahneler
from sahneler import *

TETIK = [[None, '"Tabii', "Psikoloji"], [None, "Birkaç"], [None, "Yıllar", "Ama"], [None, "Belki", "Ve"],
         [None, "Birden", "Duman"], [None, "Ama", "İnsanlar"], [None, "Bir", "Kendini", "Konuşmayı"],
         [None, "Bir:", "İki:", "Üç:"], [None, "Sonuç:", "Üstelik"], [None, "Ama", "Bu"], [None, "Üç"],
         [None, '"Sen,'], [None, "Herkes"], [None, "Biri"], [None], [None, "Marshmallow"]]

MAVI_M = (90, 130, 190)

def yatan(d, x, y, s=1.0):
    d.line([(x - 150 * s, y), (x + 120 * s, y)], fill=MUREKKEP, width=int(8 * s))
    d.ellipse((x + 120 * s, y - 36 * s, x + 192 * s, y + 36 * s), outline=MUREKKEP, width=int(6 * s), fill=KAGIT)
    d.line([(x - 150 * s, y), (x - 230 * s, y - 30 * s)], fill=MUREKKEP, width=int(7 * s))
    d.line([(x - 150 * s, y), (x - 230 * s, y + 20 * s)], fill=MUREKKEP, width=int(7 * s))
    d.line([(x + 60 * s, y), (x + 20 * s, y - 70 * s)], fill=MUREKKEP, width=int(7 * s))

def kalabalik(d, xs, y, s=0.8, renk=ACIK, c=GRI):
    for x in xs:
        insan(d, x, y, s, govde_renk=renk, c=c)

def gazete(im, damga=False):
    d = kart(im, (420, 170, 1600, 880), fill=(250, 246, 236))
    metin(d, (1010, 240), "GAZETE · MART 1964", F("serif", 40), GRI)
    d.line([(470, 280), (1550, 280)], fill=MUREKKEP, width=3)
    metin(d, (1010, 400), "38 KİŞİ İZLEDİ,", F("serif", 100), MUREKKEP)
    metin(d, (1010, 520), "KİMSE YARDIM ETMEDİ", F("serif", 84), KIRMIZI)
    for i, w in enumerate([900, 820, 860, 760]):
        d.line([(1010 - w // 2, 630 + i * 50), (1010 + w // 2, 630 + i * 50)], fill=ACIK, width=10)
    if damga:
        ov = Image.new("RGBA", (620, 170), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
        od.rounded_rectangle((6, 6, 614, 164), 20, outline=KIRMIZI, width=12)
        od.text((310, 85), "ABARTILI!", font=F("sans_b", 96), fill=KIRMIZI, anchor="mm")
        ov = ov.rotate(-12, expand=True, resample=Image.BICUBIC)
        im.paste(ov, (1150, 560), ov)

def oda(im, duman=0, kisi=1):
    d = kart(im, (240, 220, 1780, 900), fill=(250, 245, 236))
    d.rectangle((1500, 340, 1700, 880), fill=(170, 135, 100), outline=MUREKKEP, width=6)
    d.ellipse((1520, 600, 1544, 624), fill=ALTIN)
    d.rectangle((1540, 820, 1660, 860), fill=(110, 100, 90))
    n = [0, 3, 8][duman]
    for i in range(n):
        x = 1460 - i * 130; y = 800 - i * 60 - (i % 2) * 40
        d.ellipse((x - 80 - i * 12, y - 55 - i * 8, x + 80 + i * 12, y + 55 + i * 8), fill=(150, 150, 150) if i < 3 else (185, 185, 185))
    xs = [520] if kisi == 1 else [420, 700, 980]
    for j, x in enumerate(xs):
        insan(d, x, 860, 0.95, kollar="ileri", govde_renk=(200, 225, 205) if j == 0 else ACIK)
        d.rectangle((x + 40, 640, x + 200, 660), fill=(170, 135, 100))
        d.rectangle((x + 70, 600, x + 160, 640), fill=(255, 255, 255), outline=MUREKKEP, width=3)
    return d

def s0(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 2:
        metin(d, (CX, 120), "PSİKOLOJİNİN EN ÜNLÜ DENEYLERİ", F("sans_b", 40), KIRMIZI)
        metin(d, (CX, 205), "Bölüm 4 · Seyirci Etkisi", F("serif", 92))
        cizgi_alt(d, CX, 272, 700)
        yatan(d, CX, 760, 1.1)
        kalabalik(d, [420, 580, 1440, 1600], 820, 0.85)
        metin(d, (CX, 890), "Darley & Latané · 1968", F("serif_i", 46), GRI)
        return im
    metin(d, (CX, 130), "1 kişi mi, 50 kişi mi?", F("serif", 92))
    d = kart(im, (200, 280, 920, 860)); metin(d, (560, 340), "TEK KİŞİ", F("sans_b", 50), MUREKKEP)
    yatan(d, 640, 760, 0.7); insan(d, 380, 800, 0.8, govde_renk=(200, 225, 205))
    d = kart(im, (1100, 280, 1820, 860)); metin(d, (1460, 340), "KALABALIK", F("sans_b", 50), MUREKKEP)
    yatan(d, 1460, 760, 0.7)
    kalabalik(d, [1170, 1260, 1350, 1570, 1660, 1750], 800, 0.5)
    if k == 1:
        baloncuk(im, 1280, 420, "“Tabii ki kalabalıkta!”", F("serif_bi", 44), kuyruk="sol")
    else:
        metin(d, (1010, 570), "?", F("serif", 150), KIRMIZI)
    return im

def s1(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 130), "1964 · New York", F("serif", 96))
        for i, (x, h) in enumerate([(260, 420), (500, 520), (760, 380), (1020, 560), (1290, 440), (1540, 500)]):
            d.rectangle((x, 900 - h, x + 200, 900), fill=(205, 192, 176), outline=MUREKKEP, width=5)
            for r in range(h // 90):
                for c in range(3):
                    yy = 900 - h + 30 + r * 90; xx = x + 25 + c * 58
                    d.rectangle((xx, yy, xx + 34, yy + 46), fill=(255, 220, 120) if (r + c + i) % 3 == 0 else (120, 110, 100))
        d.line([(160, 900), (1860, 900)], fill=MUREKKEP, width=8)
        d.ellipse((1720, 170, 1820, 270), fill=(240, 228, 190))
        return im
    gazete(im)
    return im

def s2(k):
    im = kagit()
    gazete(im, damga=k >= 1)
    d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 960 - 40), "Bütün Amerika sarsıldı", F("serif_i", 52), GRI)
    if k >= 2:
        ov = Image.new("RGBA", im.size, (245, 239, 228, 215)); im.paste(ov, (0, 0), ov)
        d = ImageDraw.Draw(im)
        metin(d, (CX, 430), "Ama bir soru kaldı:", F("serif_i", 70), GRI)
        metin(d, (CX, 560), "İnsanlar neden kıpırdamaz?", F("serif", 100), KIRMIZI)
    return im

def s3(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 150), "John Darley & Bibb Latané", F("serif", 90))
    insan(d, 700, 860, 1.0, govde_renk=(214, 180, 140)); insan(d, 1320, 860, 1.0, govde_renk=(160, 175, 205))
    if k >= 1:
        baloncuk(im, 760, 300, "“Belki sorun insanlar değil…\nkalabalığın kendisi?”", F("serif_bi", 50))
    if k >= 2:
        d = ImageDraw.Draw(im)
        # deney şişesi
        d.polygon([(960, 640), (1060, 640), (1120, 860), (900, 860)], fill=(200, 225, 205), outline=MUREKKEP)
        d.line([(960, 640), (1060, 640), (1120, 860), (900, 860), (960, 640)], fill=MUREKKEP, width=6)
        d.rectangle((975, 560, 1045, 640), outline=MUREKKEP, width=6)
        for i in range(3):
            d.ellipse((990 + i * 30, 520 - i * 40, 1010 + i * 30, 540 - i * 40), fill=ACIK)
    return im

def s4(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "Deney 1: Duman dolu oda", F("serif", 84))
    oda(im, duman=k)
    return im

def s5(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        baslik(d, "Dumanı kaç kişi haber verdi?", 130)
        veriler = [("Yalnızken", 75, YESIL, True), ("2 tepkisiz kişiyle\nbirlikte", 10, KIRMIZI, k >= 1)]
        bar_grafik(im, veriler, (300, 280, 1720, 930), en_buyuk=90)
        return im
    metin(d, (CX, 120), "…ve anket doldurmaya devam ettiler", F("serif_i", 70), KIRMIZI)
    oda(im, duman=2, kisi=3)
    return im

def s6(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        baslik(d, "Deney 2: Mikrofonda kriz", 130)
        for i in range(4):
            x = 280 + i * 380
            d = kart(im, (x, 300, x + 300, 640), fill=(240, 232, 220))
            insan(d, x + 150, 620, 0.6, govde_renk=ACIK if i else (253, 225, 215))
            d.ellipse((x + 230, 330, x + 280, 380), fill=MUREKKEP)
            d.line([(x + 255, 380), (x + 255, 440)], fill=MUREKKEP, width=6)
        if k >= 1:
            baloncuk(im, 280, 180, "yardım edin!", F("sans_b", 40), renk=KIRMIZI)
            d = ImageDraw.Draw(im)
            for i in range(3):
                d.arc((420 - 40 - i * 40, 400 - 40 - i * 40, 420 + 40 + i * 40, 400 + 40 + i * 40), 300, 60, fill=KIRMIZI, width=5)
        return im
    baslik(d, "Kim hemen yardıma koştu?", 130)
    veriler = [("Yalnız\nsananlar", 85, YESIL, True), ("4 kişi daha\nvar sananlar", 31, KIRMIZI, k >= 3)]
    bar_grafik(im, veriler, (300, 280, 1720, 930), en_buyuk=100)
    return im

def s7(k):
    im = kagit(); d = ImageDraw.Draw(im)
    baslik(d, "Neden kimse kıpırdamıyor?", 120)
    if k == 0:
        metin(d, (CX, 560), "?", F("serif", 300), KIRMIZI)
        return im
    items = [("1", "Sorumluluk dağılıyor", "“Nasılsa biri arar.”", ALTIN),
             ("2", "Herkes birbirine bakıyor", "“Panik yoksa sorun yok.”", MAVI_M),
             ("3", "Rezil olma korkusu", "“Ya yanlış anladıysam?”", KIRMIZI)]
    for i, (n, t, q, c) in enumerate(items):
        if k < i + 1:
            continue
        x = 140 + i * 590
        d = kart(im, (x, 280, x + 540, 880))
        d.ellipse((x + 210, 320, x + 330, 440), fill=c)
        metin(d, (x + 270, 380), n, F("serif", 80), (255, 255, 255))
        metin(d, (x + 270, 520), t, F("serif", 42))
        metin(d, (x + 270, 640), q, F("serif_i", 38), GRI)
    return im

def s8(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 300), "SÜRPRİZ!", F("sans_b", 170), KIRMIZI)
        metin(d, (CX, 460), "2019 · 3 ülke · gerçek kamera kayıtları", F("serif_i", 60))
        for i, x in enumerate([600, 1010, 1420]):
            d.rounded_rectangle((x - 110, 600, x + 80, 700), 16, fill=MUREKKEP)
            d.polygon([(x + 80, 620), (x + 150, 590), (x + 150, 710), (x + 80, 680)], fill=MUREKKEP)
            d.ellipse((x - 70, 625, x - 20, 675), fill=KIRMIZI)
            d.line([(x - 10, 600), (x - 10, 560), (x - 60, 540)], fill=MUREKKEP, width=8)
        return im
    baslik(d, "Gerçek hayatta ne oluyor?", 120)
    for i in range(10):
        x = 260 + i * 160
        insan(d, x, 640, 0.6, kollar="ileri" if i < 9 else "asagi", govde_renk=YESIL if i < 9 else ACIK, c=MUREKKEP if i < 9 else GRI)
    metin(d, (CX, 740), "10 olayın 9'unda en az bir kişi yardıma koştu", F("serif", 58), YESIL)
    if k >= 2:
        d = kart(im, (560, 800, 1460, 900), fill=(236, 245, 238), kenar=YESIL, kw=5)
        metin(d, (1010, 850), "kalabalık büyüdükçe yardım ihtimali ↑", F("sans_b", 38), YESIL)
    return im

def s9(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 380), "İnsanlar sandığımızdan", F("serif", 96))
        metin(d, (CX, 510), "çok daha iyi!", F("serif", 110), YESIL)
        return im
    baslik(d, "Ama her birimiz için…", 120)
    d.line([(300, 860), (1700, 860)], fill=MUREKKEP, width=4)
    d.line([(300, 860), (300, 300)], fill=MUREKKEP, width=4)
    pts = [(300 + i * 140, 360 + 480 * (1 - 1 / (1 + i * 0.5))) for i in range(11)]
    d.line(pts, fill=KIRMIZI, width=10)
    metin(d, (1000, 920 - 10), "kalabalık büyüdükçe →", F("sans_m", 36), GRI)
    metin(d, (480, 300), "kişisel yardım ihtimali", F("sans_m", 34), GRI, anchor="lm")
    if k >= 2:
        d = kart(im, (1120, 300, 1760, 520), fill=(236, 245, 238), kenar=YESIL, kw=6)
        metin(d, (1440, 410), "“O biri” ol!", F("serif", 80), YESIL)
    return im

def s10(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 330), "Peki bu senin hayatında", F("serif", 96))
    metin(d, (CX, 450), "ne işe yarar?", F("serif", 96))
    if k >= 1:
        metin(d, (CX, 660), "3 DERS", F("sans_b", 150), KIRMIZI)
        for i in range(3):
            yildiz(d, CX - 260 + i * 260, 820, 26, ALTIN)
    return im

def s11(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 1, "Tek bir kişiye seslen")
    yatan(d, 420, 820, 0.9)
    d.line([(560, 760), (900, 600)], fill=KIRMIZI, width=10); d.polygon([(900, 580), (950, 590), (915, 630)], fill=KIRMIZI)
    for i, x in enumerate([1050, 1250, 1450, 1650]):
        insan(d, x, 860, 0.95, govde_renk=MAVI_M if i == 1 else ACIK, c=MUREKKEP if i == 1 else GRI)
    if k >= 1:
        baloncuk(im, 520, 290, "“Sen, mavi montlu!\nAmbulans çağır!”", F("serif_bi", 56), kuyruk="sag", renk=KIRMIZI)
    return im

def s12(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 2, "“Nasılsa biri arar” deme")
    box = baloncuk(im, 300, 360, "“Nasılsa biri arar.”", F("serif_i", 80), kuyruk="sol")
    d = ImageDraw.Draw(im)
    d.line([(box[0] - 20, box[3] - 20), (box[2] + 20, box[1] + 20)], fill=KIRMIZI, width=14)
    if k >= 1:
        # telefon
        d = kart(im, (1340, 300, 1640, 860), fill=(40, 36, 34), r=40)
        d.rounded_rectangle((1365, 350, 1615, 790), 16, fill=(252, 249, 243))
        metin(d, (1490, 470), "112", F("sans_b", 90), KIRMIZI)
        d.ellipse((1430, 600, 1550, 720), fill=YESIL)
        metin(d, (1490, 660), "ARA", F("sans_b", 34), (255, 255, 255))
        metin(d, (720, 720), "Emin değilsen sen ara!", F("serif", 64), KIRMIZI)
    return im

def s13(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 3, "İlk adımı sen at")
    xs = [420, 720, 1020, 1320, 1620]
    for i, x in enumerate(xs):
        hareket = i == 0 or (k >= 1 and i <= 3)
        insan(d, x, 880, 1.05, kollar="ileri" if hareket else "asagi", govde_renk=YESIL if hareket else ACIK, c=MUREKKEP if hareket else GRI)
    d.line([(300, 930), (1800, 930)], fill=GRI, width=4)
    if k >= 1:
        for x in xs[:4]:
            d.polygon([(x + 90, 560), (x + 130, 580), (x + 90, 600)], fill=YESIL)
        metin(d, (CX, 330), "biri başlayınca diğerleri gelir", F("serif_i", 56), YESIL)
    return im

def s14(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 230), "“", F("serif", 260), ALTIN)
    metin(d, (CX, 430), "Kalabalık seni korumaz…", F("serif_i", 80))
    metin(d, (CX, 570), "ama sen, kalabalığı", F("serif_bi", 92), KIRMIZI)
    metin(d, (CX, 680), "harekete geçirebilirsin.", F("serif_i", 80))
    cizgi_alt(d, CX, 790, 600)
    metin(d, (CX, 860), "Seyirci Etkisi · Darley & Latané", F("sans_m", 36), GRI)
    return im

def s15(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 140), "SIRADAKİ BÖLÜM", F("sans_b", 44), KIRMIZI)
    metin(d, (CX, 240), "Marshmallow Testi" if k >= 1 else "Bekler miydin?", F("serif", 100))
    # çocuk + tabak
    insan(d, 760, 880, 0.8, govde_renk=(240, 200, 120))
    d.rectangle((860, 700, 1300, 730), fill=(170, 135, 100), outline=MUREKKEP, width=4)
    d.ellipse((980, 660, 1180, 710), fill=(255, 255, 255), outline=MUREKKEP, width=4)
    for x in (1040, 1110):
        d.rounded_rectangle((x - 28, 610, x + 28, 672), 18, fill=(255, 250, 245), outline=MUREKKEP, width=4)
    d.line([(900, 730), (900, 880)], fill=MUREKKEP, width=8); d.line([(1260, 730), (1260, 880)], fill=MUREKKEP, width=8)
    metin(d, (1440, 600), "1 şimdi  veya  2 sonra?", F("serif_i", 46), GRI, anchor="lm")
    return im

SAHNELER = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15]
