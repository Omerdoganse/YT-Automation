# Bölüm 4 · Seyirci Etkisi — sahneler (kısa bölüm)
from sahneler import *

TETIK = [[None, "Sence", "Cevap"], [None, "Gazeteler", "Bu"], [None, "Gönüllüler", "Yalnız", "Ama"],
         [None, "Yalnız", "Ama"], [None, "Ve"], [None, "Üç"], [None, '"Sen,'], [None], [None, "Biri"], [None]]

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
    if k == 0:
        metin(d, (CX, 130), "Biri yere yığılıyor…", F("serif", 92))
        yatan(d, CX, 720, 1.3)
        kalabalik(d, [300, 460, 620, 1400, 1560, 1720], 820, 0.85)
        baloncuk(im, 1000, 420, "yardım…", F("serif_i", 50), renk=KIRMIZI)
        return im
    metin(d, (CX, 130), "Ne zaman yardım gelir?", F("serif", 92))
    d = kart(im, (200, 280, 920, 860)); metin(d, (560, 340), "YALNIZKEN", F("sans_b", 50), YESIL)
    yatan(d, 640, 760, 0.7); insan(d, 380, 800, 0.8, govde_renk=(200, 225, 205))
    d = kart(im, (1100, 280, 1820, 860)); metin(d, (1460, 340), "KALABALIKTA", F("sans_b", 50), KIRMIZI)
    yatan(d, 1460, 760, 0.7)
    kalabalik(d, [1170, 1280, 1640, 1750], 800, 0.55)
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
        return im
    d = kart(im, (420, 170, 1600, 900), fill=(250, 246, 236))
    metin(d, (1010, 240), "GAZETE · MART 1964", F("serif", 40), GRI)
    d.line([(470, 280), (1550, 280)], fill=MUREKKEP, width=3)
    metin(d, (1010, 400), "38 KİŞİ İZLEDİ,", F("serif", 100), MUREKKEP)
    metin(d, (1010, 520), "KİMSE YARDIM ETMEDİ", F("serif", 84), KIRMIZI)
    for i, w in enumerate([900, 820, 860, 760]):
        d.line([(1010 - w // 2, 630 + i * 50), (1010 + w // 2, 630 + i * 50)], fill=ACIK, width=10)
    if k >= 2:
        ov = Image.new("RGBA", (620, 170), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
        od.rounded_rectangle((6, 6, 614, 164), 20, outline=KIRMIZI, width=12)
        od.text((310, 85), "ABARTILI!", font=F("sans_b", 96), fill=KIRMIZI, anchor="mm")
        ov = ov.rotate(-12, expand=True, resample=Image.BICUBIC)
        im.paste(ov, (1150, 560), ov)
    return im

def s2(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 330), "John Darley & Bibb Latané", F("serif", 96))
        metin(d, (CX, 450), "bir deney tasarladı", F("serif_i", 64), GRI)
        insan(d, 820, 900, 0.9, govde_renk=(214, 180, 140)); insan(d, 1200, 900, 0.9, govde_renk=(160, 175, 205))
        return im
    if k == 1:
        metin(d, (CX, 120), "Duman dolu oda", F("serif", 84))
        d = kart(im, (240, 220, 1780, 900), fill=(250, 245, 236))
        d.rectangle((1500, 340, 1700, 880), fill=(170, 135, 100), outline=MUREKKEP, width=6)
        d.ellipse((1520, 600, 1544, 624), fill=ALTIN)
        for i in range(7):
            x = 1460 - i * 110; y = 820 - i * 70 - (i % 2) * 30
            d.ellipse((x - 70 - i * 10, y - 50 - i * 6, x + 70 + i * 10, y + 50 + i * 6), fill=(150, 150, 150) if i < 3 else (185, 185, 185))
        insan(d, 520, 860, 1.05, kollar="ileri", govde_renk=(200, 225, 205))
        d.rectangle((560, 640, 760, 660), fill=(170, 135, 100))
        d.rectangle((600, 600, 700, 640), fill=(255, 255, 255), outline=MUREKKEP, width=3)
        return im
    baslik(d, "Dumanı kaç kişi haber verdi?", 130)
    veriler = [("Yalnızken", 75, YESIL, True), ("2 pasif kişiyle\nbirlikte", 10, KIRMIZI, k >= 3)]
    bar_grafik(im, veriler, (300, 280, 1720, 930), en_buyuk=90)
    return im

def s3(k):
    im = kagit(); d = ImageDraw.Draw(im)
    baslik(d, "İkinci deney: sara krizi", 130)
    # interkom kabinleri
    for i in range(4):
        x = 280 + i * 380
        d = kart(im, (x, 300, x + 300, 640), fill=(240, 232, 220))
        insan(d, x + 150, 620, 0.6, govde_renk=ACIK if i else (253, 225, 215))
        d.ellipse((x + 230, 330, x + 280, 380), fill=MUREKKEP)
    baloncuk(im, 280, 200 + 0, "kriz!", F("sans_b", 40), renk=KIRMIZI)
    d = ImageDraw.Draw(im)
    if k >= 1:
        d = kart(im, (240, 700, 960, 880), fill=(236, 245, 238), kenar=YESIL, kw=5)
        metin(d, (600, 750), "Yalnız sananlar", F("serif_i", 40), GRI)
        metin(d, (600, 825), "hepsi yardıma koştu", F("serif", 54), YESIL)
    if k >= 2:
        d = kart(im, (1060, 700, 1780, 880), fill=(253, 238, 232), kenar=KIRMIZI, kw=5)
        metin(d, (1420, 750), "Kalabalık sananlar", F("serif_i", 40), GRI)
        metin(d, (1420, 825), "1/3'ten fazlası kalkmadı", F("serif", 54), KIRMIZI)
    return im

def s4(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        baslik(d, "Sorumluluk dağılıyor", 130)
        cx, cy, R = 700, 580, 260
        renk = [KIRMIZI, ALTIN, YESIL, MAVI_M, GRI, (200, 160, 150)]
        for i in range(6):
            d.pieslice((cx - R, cy - R, cx + R, cy + R), i * 60, (i + 1) * 60, fill=renk[i], outline=MUREKKEP, width=4)
        metin(d, (cx, cy + R + 60), "herkese küçük bir parça", F("serif_i", 44), GRI)
        baloncuk(im, 1100, 420, "“Nasılsa biri arar.”", F("serif_bi", 64))
        return im
    baslik(d, "Herkes birbirine bakıyor", 130)
    xs = [360, 620, 880, 1140, 1400, 1660]
    for x in xs:
        insan(d, x, 860, 0.95, govde_renk=ACIK)
        d.ellipse((x - 12, 860 - 250 * 0.95 - 8, x + 2, 860 - 250 * 0.95 + 6), fill=MUREKKEP)
    baloncuk(im, 560, 300, "“Kimse panik yapmıyorsa,\nsorun yok demek…”", F("serif_i", 52))
    return im

def s5(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 330), "Peki bu senin hayatında", F("serif", 96))
    metin(d, (CX, 450), "ne işe yarar?", F("serif", 96))
    if k >= 1:
        metin(d, (CX, 660), "3 DERS", F("sans_b", 150), KIRMIZI)
        for i in range(3):
            yildiz(d, CX - 260 + i * 260, 820, 26, ALTIN)
    return im

def s6(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 1, "Tek bir kişiye seslen")
    yatan(d, 420, 820, 0.9)
    d.line([(560, 760), (900, 600)], fill=KIRMIZI, width=10); d.polygon([(900, 580), (950, 590), (915, 630)], fill=KIRMIZI)
    for i, x in enumerate([1050, 1250, 1450, 1650]):
        insan(d, x, 860, 0.95, govde_renk=MAVI_M if i == 1 else ACIK, c=MUREKKEP if i == 1 else GRI)
    if k >= 1:
        baloncuk(im, 520, 290, "“Sen, mavi montlu!\nAmbulans çağır!”", F("serif_bi", 56), kuyruk="sag", renk=KIRMIZI)
    return im

def s7(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 2, "Başkasının yapacağını varsayma")
    box = baloncuk(im, 560, 380, "“Nasılsa biri arar.”", F("serif_i", 96), kuyruk="sol")
    d = ImageDraw.Draw(im)
    d.line([(box[0] - 20, box[3] - 20), (box[2] + 20, box[1] + 20)], fill=KIRMIZI, width=14)
    metin(d, (CX, 780), "Belki kimse aramadı.", F("serif", 70), KIRMIZI)
    return im

def s8(k):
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

def s9(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 230), "“", F("serif", 260), ALTIN)
    metin(d, (CX, 430), "Kalabalık seni korumaz…", F("serif_i", 80))
    metin(d, (CX, 560), "ama bir kişinin cesareti", F("serif_bi", 88), KIRMIZI)
    metin(d, (CX, 670), "herkesi harekete geçirebilir.", F("serif_i", 80))
    cizgi_alt(d, CX, 780, 600)
    metin(d, (CX, 850), "Seyirci Etkisi · Darley & Latané", F("sans_m", 36), GRI)
    return im

SAHNELER = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9]
