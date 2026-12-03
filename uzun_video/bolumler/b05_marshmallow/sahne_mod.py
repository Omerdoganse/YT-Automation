# Bölüm 5 · Marshmallow Testi — sahneler
from sahneler import *

TETIK = [[None, "Bekler", "Bu"], [None, "Psikolog", "Her", "Masada"], [None, "Beklemek", "Ve"],
         [None, "Bazıları", "Bazıları", "Bazıları", "Bazıları"], [None, "Mischel,", "Daha", "Ve"],
         [None, "Marshmallow"], [None, "Testten", "Sonuç", "Sözü", "Sözü"], [None, "Çocuk,"],
         [None, "Yaklaşık", "Aile"], [None, "Sabır"], [None, "Üç"], [None, "En", "Telefonunu"],
         [None, "Bazı", "Arzuyu"], [None, "İnsanlar,", "Kendine"], [None], [None, "Pygmalion"]]

COCUK = (240, 200, 120)
PEMBE = (250, 225, 230)

def seker(d, x, y, s=1.0):
    d.rounded_rectangle((x - 30 * s, y - 34 * s, x + 30 * s, y + 34 * s), int(22 * s), fill=(255, 251, 246), outline=MUREKKEP, width=max(3, int(4 * s)))
    d.ellipse((x - 30 * s, y - 44 * s, x + 30 * s, y - 24 * s), fill=(255, 251, 246), outline=MUREKKEP, width=max(3, int(4 * s)))

def tabak(d, x, y, n=1, s=1.0):
    d.ellipse((x - 110 * s, y - 25 * s, x + 110 * s, y + 25 * s), fill=(255, 255, 255), outline=MUREKKEP, width=max(3, int(4 * s)))
    for i in range(n):
        seker(d, x + (i - (n - 1) / 2) * 70 * s, y - 40 * s, s)

def zil(d, x, y, s=1.0):
    d.chord((x - 50 * s, y - 60 * s, x + 50 * s, y + 40 * s), 180, 360, fill=ALTIN, outline=MUREKKEP, width=4)
    d.rectangle((x - 60 * s, y - 10 * s, x + 60 * s, y + 4 * s), fill=MUREKKEP)
    d.ellipse((x - 10 * s, y - 76 * s, x + 10 * s, y - 56 * s), fill=MUREKKEP)

def masa(d, x0, x1, y):
    d.rectangle((x0, y, x1, y + 26), fill=(170, 135, 100), outline=MUREKKEP, width=4)
    d.line([(x0 + 30, y + 26), (x0 + 30, y + 200)], fill=MUREKKEP, width=8)
    d.line([(x1 - 30, y + 26), (x1 - 30, y + 200)], fill=MUREKKEP, width=8)

def cocuk(d, x, y, s=1.0, kollar="asagi"):
    return insan(d, x, y, s, kollar=kollar, govde_renk=COCUK)

def s0(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 2:
        metin(d, (CX, 120), "PSİKOLOJİNİN EN ÜNLÜ DENEYLERİ", F("sans_b", 40), KIRMIZI)
        metin(d, (CX, 205), "Bölüm 5 · Marshmallow Testi", F("serif", 92))
        cizgi_alt(d, CX, 272, 760)
        cocuk(d, 780, 860, 0.8); masa(d, 880, 1300, 680); tabak(d, 1090, 660, 1)
        metin(d, (CX, 900), "Walter Mischel · Stanford · 1970'ler", F("serif_i", 46), GRI)
        return im
    cocuk(d, 520, 880, 1.0); masa(d, 680, 1260, 680); tabak(d, 970, 660, 1)
    baloncuk(im, 1040, 230, "“Hemen yiyebilirsin…\nama beklersen İKİ tane!”", F("serif_bi", 52), kuyruk="sol")
    d = ImageDraw.Draw(im)
    if k >= 1:
        metin(d, (1560, 660), "Bekler\nmiydin?", F("serif", 90), KIRMIZI)
    return im

def s1(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 170), "Yine Stanford Üniversitesi", F("serif", 90))
        metin(d, (CX, 280), "1970'ler", F("serif_i", 70), GRI)
        bx, by = CX, 860
        d.rectangle((bx - 420, by - 300, bx + 420, by), outline=MUREKKEP, width=6, fill=(236, 214, 190))
        for i in range(7):
            x = bx - 330 + i * 110
            d.arc((x - 40, by - 260, x + 40, by - 180), 180, 360, fill=MUREKKEP, width=5)
            d.rectangle((x - 40, by - 220, x + 40, by - 30), outline=MUREKKEP, width=5)
        d.polygon([(bx - 460, by - 300), (bx + 460, by - 300), (bx + 420, by - 350), (bx - 420, by - 350)], fill=(200, 90, 70), outline=MUREKKEP)
        return im
    if k == 1:
        metin(d, (CX, 150), "Walter Mischel ve anaokulu çocukları", F("serif", 76))
        insan(d, 460, 900, 1.3, govde_renk=(160, 175, 205))
        for i, x in enumerate([900, 1100, 1300, 1500, 1700]):
            cocuk(d, x, 900, 0.75)
        return im
    metin(d, (CX, 130), "Küçük bir oda…", F("serif", 84))
    d = kart(im, (300, 230, 1720, 900), fill=(250, 245, 236))
    d.rectangle((1450, 320, 1640, 880), fill=(170, 135, 100), outline=MUREKKEP, width=6)
    d.ellipse((1470, 600, 1494, 624), fill=ALTIN)
    cocuk(d, 560, 870, 1.0)
    if k >= 3:
        masa(d, 700, 1260, 680)
        zil(d, 820, 670, 1.0)
        tabak(d, 1080, 660, 1)
        metin(d, (820, 760 + 40), "zil", F("sans_m", 32), GRI)
        metin(d, (1080, 800), "en sevdiği şeker", F("sans_m", 32), GRI)
    return im

def s2(k):
    im = kagit(); d = ImageDraw.Draw(im)
    baslik(d, "Kural çok basit", 120)
    d = kart(im, (200, 280, 900, 820), fill=(236, 245, 238), kenar=YESIL, kw=6)
    metin(d, (550, 360), "BEKLERSEN", F("sans_b", 56), YESIL)
    tabak(d, 550, 600, 2, 1.3)
    metin(d, (550, 740), "2 şeker", F("serif", 70), YESIL)
    if k >= 1:
        d = kart(im, (1120, 280, 1820, 820), fill=(253, 238, 232), kenar=KIRMIZI, kw=6)
        metin(d, (1470, 360), "ZİLİ ÇALARSAN", F("sans_b", 56), KIRMIZI)
        zil(d, 1330, 600, 1.2); tabak(d, 1590, 620, 1, 0.9)
        metin(d, (1470, 740), "1 şeker", F("serif", 70), KIRMIZI)
    if k >= 2:
        d = kart(im, (760, 600, 1260, 900), fill=(255, 247, 228), kenar=ALTIN, kw=6)
        metin(d, (1010, 700), "15:00", F("sans_b", 110), MUREKKEP)
        metin(d, (1010, 830), "dakika boyunca…", F("serif_i", 44), GRI)
    return im

def s3(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 110), "Ve tam bir şov başlıyor!", F("serif", 80))
    if k == 0:
        cocuk(d, 760, 880, 1.2); masa(d, 900, 1400, 680); tabak(d, 1150, 660, 1, 1.2)
        metin(d, (CX, 330), "15 dakika… tek başına… şekerle!", F("serif_i", 56), GRI)
        return im
    kartlar = [("gözlerini kapatıyor", 1), ("şarkı söylüyor", 2), ("kokluyor, minik ısırık", 3), ("…hemen yiyor!", 4)]
    for i, (t, kk) in enumerate(kartlar):
        if k < kk:
            continue
        r, c = divmod(i, 2)
        x0 = 200 + c * 840; y0 = 200 + r * 360
        d = kart(im, (x0, y0, x0 + 780, y0 + 320), fill=(252, 249, 243), kenar=KIRMIZI if i == 3 else MUREKKEP)
        bx, by = x0 + 170, y0 + 300
        hb = cocuk(d, bx, by, 0.75)
        if i == 0:
            d.line([(bx - 22, hb - 4), (bx - 6, hb - 4)], fill=MUREKKEP, width=6); d.line([(bx + 6, hb - 4), (bx + 22, hb - 4)], fill=MUREKKEP, width=6)
            d.rectangle((bx - 34, hb - 14, bx + 34, hb + 6), outline=None, fill=None)
            d.line([(bx - 40, hb + 30), (bx + 40, hb + 30)], fill=MUREKKEP, width=4)
        if i == 1:
            for j in range(3):
                nx, ny = bx + 70 + j * 40, hb - 20 - j * 24
                d.ellipse((nx - 12, ny - 9, nx + 12, ny + 9), fill=ALTIN)
                d.line([(nx + 10, ny), (nx + 10, ny - 40)], fill=ALTIN, width=4)
        tabak(d, x0 + 400, y0 + 240, 1, 0.7) if i != 3 else tabak(d, x0 + 400, y0 + 240, 0, 0.7)
        metin(d, (x0 + 560, y0 + 120), t, F("serif", 36), KIRMIZI if i == 3 else MUREKKEP)
    return im

def s4(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 420), "Asıl ilginç olan…", F("serif_i", 90))
        metin(d, (CX, 560), "YILLAR SONRA", F("sans_b", 130), KIRMIZI)
        return im
    if k < 3:
        baslik(d, "Ergenlikte tekrar incelendi", 120)
        cocuk(d, 380, 860, 0.8)
        d.line([(500, 700), (720, 700)], fill=GRI, width=6); d.polygon([(720, 682), (756, 700), (720, 718)], fill=GRI)
        insan(d, 900, 860, 1.15, govde_renk=COCUK)
        if k >= 2:
            d = kart(im, (1120, 300, 1800, 520), fill=(236, 245, 238), kenar=YESIL, kw=5)
            metin(d, (1460, 360), "Daha uzun bekleyenler:", F("serif_i", 40), GRI)
            metin(d, (1460, 450), "sınav puanı ↑", F("serif", 60), YESIL)
            d = kart(im, (1120, 580, 1800, 800), fill=(236, 245, 238), kenar=YESIL, kw=5)
            metin(d, (1460, 690), "stresle başa çıkma ↑", F("serif", 56), YESIL)
        return im
    d = kart(im, (420, 170, 1600, 880), fill=(250, 246, 236))
    metin(d, (1010, 240), "GAZETE MANŞETİ", F("serif", 40), GRI)
    d.line([(470, 280), (1550, 280)], fill=MUREKKEP, width=3)
    metin(d, (1010, 420), "SABIRLI ÇOCUK,", F("serif", 110), MUREKKEP)
    metin(d, (1010, 550), "BAŞARILI YETİŞKİN!", F("serif", 96), KIRMIZI)
    for i, w in enumerate([900, 820, 860]):
        d.line([(1010 - w // 2, 660 + i * 55), (1010 + w // 2, 660 + i * 55)], fill=ACIK, width=10)
    return im

def s5(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 130), "Kitaplar, seminerler, ebeveynler…", F("serif", 76))
    for i in range(5):
        x = 260 + i * 120
        c = [KIRMIZI, YESIL, ALTIN, (160, 175, 205), (200, 160, 150)][i]
        d.rounded_rectangle((x, 400, x + 100, 840), 10, fill=c, outline=MUREKKEP, width=4)
        d.line([(x + 20, 460), (x + 80, 460)], fill=(255, 255, 255), width=6)
    if k >= 1:
        # kupa
        cx = 1350
        d.polygon([(cx - 170, 360), (cx + 170, 360), (cx + 110, 620), (cx - 110, 620)], fill=ALTIN, outline=MUREKKEP)
        d.line([(cx - 170, 360), (cx + 170, 360), (cx + 110, 620), (cx - 110, 620), (cx - 170, 360)], fill=MUREKKEP, width=6)
        d.rectangle((cx - 30, 620, cx + 30, 720), fill=ALTIN, outline=MUREKKEP, width=5)
        d.rectangle((cx - 120, 720, cx + 120, 780), fill=ALTIN, outline=MUREKKEP, width=5)
        seker(d, cx, 300, 1.4)
        metin(d, (cx, 850), "İRADE GÜCÜNÜN SEMBOLÜ", F("sans_b", 44), MUREKKEP)
    return im

def s6(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 380), "AMA DUR!", F("sans_b", 200), KIRMIZI)
        metin(d, (CX, 560), "2012 · yeni bir deney", F("serif_i", 70))
        return im
    if k == 1:
        baslik(d, "Önce bir söz verildi…", 120)
        insan(d, 480, 880, 1.2, govde_renk=(160, 175, 205))
        baloncuk(im, 560, 280, "“Birazdan sana güzel\nboyalar getireceğim!”", F("serif_bi", 50))
        d = ImageDraw.Draw(im)
        cocuk(d, 1500, 880, 0.9)
        d = kart(im, (1180, 600, 1420, 760), fill=(255, 253, 246))
        metin(d, (1300, 680), "BOŞ", F("sans_b", 50), KIRMIZI)
        metin(d, (1300, 830), "…söz tutulmadı", F("serif_i", 44), KIRMIZI)
        return im
    baslik(d, "Ortalama bekleme süresi", 120)
    taban = 800
    d.line([(300, taban), (1720, taban)], fill=MUREKKEP, width=4)
    for i, (et, v, c, g) in enumerate([("Sözü tutulmayan\nçocuklar", 3, KIRMIZI, k >= 3), ("Sözü tutulan\nçocuklar", 12, YESIL, k >= 4)]):
        cx = 655 + i * 710
        for j, sat in enumerate(et.split("\n")):
            metin(d, (cx, taban + 45 + j * 44), sat, F("serif", 40), MUREKKEP if g else ACIK)
        if not g:
            continue
        h = 430 * v / 12
        d.rounded_rectangle((cx - 170, taban - h, cx + 170, taban), 14, fill=c, outline=MUREKKEP, width=4)
        metin(d, (cx, taban - h - 50), f"~{v} dk", F("serif", 64), c)
    if k >= 4:
        metin(d, (1010, 420), "4 kat!", F("sans_b", 80), YESIL)
    return im

def s7(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 250), "Sadece irade değil…", F("serif", 100))
    if k >= 1:
        cocuk(d, 700, 900, 1.1)
        baloncuk(im, 820, 380, "“Söz verilen şey\ngerçekten gelecek mi?”", F("serif_bi", 58))
        d = ImageDraw.Draw(im)
        metin(d, (1500, 780), "GÜVEN", F("sans_b", 110), ALTIN)
    return im

def s8(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 380), "2018", F("sans_b", 200), KIRMIZI)
        metin(d, (CX, 560), "Büyük tekrar çalışması", F("serif", 84))
        return im
    baslik(d, "~900 çocukla tekrar", 120)
    for i in range(300):
        r, c = divmod(i, 30)
        x = 230 + c * 52; y = 280 + r * 38
        d.ellipse((x - 12, y - 12, x + 12, y + 12), fill=COCUK if (i * 7) % 5 else (200, 160, 150))
    if k >= 2:
        d = kart(im, (360, 720, 1660, 900), fill=(253, 238, 232), kenar=KIRMIZI, kw=5)
        metin(d, (1010, 770), "Aile ve çevre hesaba katılınca…", F("serif_i", 44), GRI)
        metin(d, (1010, 845), "etki neredeyse kayboldu", F("serif", 60), KIRMIZI)
    return im

def s9(k):
    im = kagit(); d = ImageDraw.Draw(im)
    insan(d, 420, 900, 1.3, govde_renk=(160, 175, 205))
    metin(d, (420, 940 - 20), "Walter Mischel", F("serif", 44))
    if k >= 1:
        metin(d, (1150, 360), "Sabır doğuştan", F("serif", 90))
        metin(d, (1150, 480), "gelen bir yetenek değil,", F("serif", 72))
        metin(d, (1150, 620), "öğrenilebilen bir BECERİ!", F("serif_bi", 76), YESIL)
    else:
        metin(d, (1150, 460), "Mischel'in kendisi de", F("serif_i", 70), GRI)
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
    ders_bas(d, 1, "Gözden ırak, gönülden ırak")
    masa(d, 300, 900, 680); tabak(d, 600, 660, 1)
    cocuk(d, 1000, 880, 1.0)
    metin(d, (1000, 560), "← bakmıyor", F("serif_i", 40), GRI, anchor="lm") if False else None
    if k >= 1:
        metin(d, (CX, 330), "En başarılılar şekere bakmayanlardı", F("serif_i", 50), YESIL)
    if k >= 2:
        d = kart(im, (1260, 420, 1760, 880), fill=(170, 135, 100), kenar=MUREKKEP)
        d.rectangle((1300, 640, 1720, 840), fill=(150, 115, 85), outline=MUREKKEP, width=5)
        d.rounded_rectangle((1440, 690, 1580, 760), 10, fill=(40, 36, 34))
        metin(d, (1510, 520), "çekmeceye!", F("sans_b", 44), (255, 255, 255))
    return im

def s12(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 2, "Düşünceni değiştir")
    seker(d, 520, 560, 2.4)
    if k >= 0:
        d.line([(760, 560), (1020, 560)], fill=GRI, width=8); d.polygon([(1020, 540), (1060, 560), (1020, 580)], fill=GRI)
        for (x, y, r) in [(1250, 560, 110), (1380, 520, 130), (1520, 570, 100), (1350, 620, 100)]:
            d.ellipse((x - r, y - r * 0.7, x + r, y + r * 0.7), fill=(255, 255, 255), outline=MUREKKEP, width=5)
        metin(d, (1380, 760), "bir bulut gibi hayal et", F("serif_i", 46), GRI)
    if k >= 1:
        d = kart(im, (560, 820, 1460, 920), fill=(236, 245, 238), kenar=YESIL, kw=5)
        metin(d, (1010, 870), "arzuyu “sıcak” değil, “soğuk” düşün", F("sans_b", 38), YESIL)
    return im

def s13(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 3, "Güven çevresi kur")
    insan(d, 760, 880, 1.15, kollar="ileri", govde_renk=(200, 225, 205))
    insan(d, 1260, 880, 1.15, govde_renk=(160, 175, 205))
    d.ellipse((960, 560, 1060, 640), fill=ALTIN, outline=MUREKKEP, width=5)
    if k >= 1:
        baloncuk(im, 300, 300, "Emeğinin karşılığını\nalacağına inan…", F("serif_i", 46))
    if k >= 2:
        d = kart(im, (1340, 300, 1800, 500), fill=(255, 247, 228), kenar=ALTIN, kw=5)
        metin(d, (1570, 400), "sözünü tut ✓", F("serif", 58), MUREKKEP)
    return im

def s14(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 230), "“", F("serif", 260), ALTIN)
    metin(d, (CX, 430), "Sabır sadece içimizde değil…", F("serif_i", 80))
    metin(d, (CX, 570), "bulunduğumuz dünyada da saklı.", F("serif_bi", 88), KIRMIZI)
    cizgi_alt(d, CX, 690, 600)
    metin(d, (CX, 760), "Marshmallow Testi · Walter Mischel", F("sans_m", 36), GRI)
    return im

def s15(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 140), "SIRADAKİ BÖLÜM", F("sans_b", 44), KIRMIZI)
    metin(d, (CX, 240), "Pygmalion Etkisi" if k >= 1 else "“Parlak zekâlı” öğrenciler?", F("serif", 96 if k >= 1 else 76))
    insan(d, 520, 880, 1.2, govde_renk=(160, 175, 205))
    d.rectangle((640, 400, 1000, 600), fill=(60, 80, 70), outline=MUREKKEP, width=6)
    metin(d, (820, 500), "A+", F("serif", 90), (255, 255, 255))
    for i, x in enumerate([1150, 1350, 1550, 1750]):
        cocuk(d, x, 880, 0.75)
        if i in (0, 2):
            yildiz(d, x, 560, 30, ALTIN)
    return im

SAHNELER = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15]
