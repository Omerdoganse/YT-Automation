# Bölüm 7 · Pygmalion Etkisi — sahneler
from sahneler import *

TETIK = [[None, "Bir", "Ama"], [None, "Harvard'dan"], [None, "Fareler", "Peki"], [None, "Aslında"],
         [None, '"Bu', "Onlar"], [None, "O", "Çocukların"], [None, "Çocuklara", "Sekiz"], [None, "Ve"],
         [None, "Diğer", "Daha"], [None, "Öğretmenler", "Ve"], [None, "Kitap"],
         [None, "Ünlü", "Bazı", "Thorndike'a"], [None, "Etki", "Hatta"], [None, "ama", "Küçük,"],
         [None, "Üç"], [None, "Birine"], [None, "Çocuğuna,"], [None, "Kimse"], [None, "Festinger'in"]]

TAHTA = (60, 80, 70)
OGRETMEN = (160, 175, 205)
COCUK = (240, 200, 120)
SECILI = (255, 214, 120)
KAGIT_B = (252, 249, 240)


def damga(im, x, y, t, renk=KIRMIZI, boy=60, aci=-12):
    f = F("sans_b", boy)
    tmp = Image.new("RGBA", (10, 10)); w = ImageDraw.Draw(tmp).textlength(t, font=f)
    ov = Image.new("RGBA", (int(w) + 60, boy + 50), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    od.rounded_rectangle((4, 4, ov.width - 4, ov.height - 4), 14, outline=renk, width=8)
    od.text((ov.width // 2, ov.height // 2), t, font=f, fill=renk, anchor="mm")
    ov = ov.rotate(aci, expand=True, resample=Image.BICUBIC)
    im.paste(ov, (int(x - ov.width / 2), int(y - ov.height / 2)), ov)


def cocuk(d, x, y, s=0.7, secili=False):
    insan(d, x, y, s, govde_renk=SECILI if secili else COCUK)
    if secili:
        yildiz(d, x, y - 340 * s, 40 * s + 10, ALTIN)


def tahta(d, box, satirlar, boy=70):
    d.rectangle(box, fill=TAHTA, outline=MUREKKEP, width=10)
    x0, y0, x1, y1 = box
    n = len(satirlar)
    for i, t in enumerate(satirlar):
        y = y0 + (y1 - y0) * (i + 1) / (n + 1)
        metin(d, ((x0 + x1) // 2, y), t, F("serif", boy), (240, 240, 230))


def cicek(d, x, y, s=1.0, acik=True):
    d.line([(x, y), (x, y - 160 * s)], fill=YESIL, width=int(8 * s))
    d.ellipse((x - 50 * s, y - 90 * s, x, y - 60 * s), fill=YESIL)
    if acik:
        for i in range(6):
            a = i * math.pi / 3
            cx, cy = x + 34 * s * math.cos(a), y - 200 * s + 34 * s * math.sin(a)
            d.ellipse((cx - 26 * s, cy - 26 * s, cx + 26 * s, cy + 26 * s), fill=KIRMIZI, outline=MUREKKEP, width=3)
        d.ellipse((x - 20 * s, y - 220 * s, x + 20 * s, y - 180 * s), fill=ALTIN, outline=MUREKKEP, width=3)
    else:
        d.ellipse((x - 22 * s, y - 200 * s, x + 22 * s, y - 150 * s), fill=(150, 190, 140), outline=MUREKKEP, width=3)


def fare(d, x, y, s=1.0, c=GRI):
    d.ellipse((x - 70 * s, y - 40 * s, x + 70 * s, y + 40 * s), fill=c, outline=MUREKKEP, width=4)
    d.ellipse((x + 40 * s, y - 70 * s, x + 80 * s, y - 30 * s), fill=c, outline=MUREKKEP, width=4)
    d.ellipse((x + 85 * s, y - 15 * s, x + 105 * s, y + 5 * s), fill=MUREKKEP)
    d.arc((x - 170 * s, y - 40 * s, x - 60 * s, y + 60 * s), 200, 340, fill=MUREKKEP, width=5)


def labirent(d, box):
    x0, y0, x1, y1 = box
    d.rectangle(box, fill=(250, 246, 236), outline=MUREKKEP, width=8)
    st = (x1 - x0) / 6
    for i, (a, b, yuk) in enumerate([(1, 0.0, 0.65), (2, 0.35, 1.0), (3, 0.0, 0.7), (4, 0.3, 1.0), (5, 0.0, 0.6)]):
        x = x0 + a * st
        d.line([(x, y0 + (y1 - y0) * b), (x, y0 + (y1 - y0) * yuk)], fill=MUREKKEP, width=8)


def s0(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        tahta(d, (250, 160, 900, 520), ["★"], 140)
        insan(d, 400, 900, 1.3, kollar="ileri", govde_renk=OGRETMEN)
        cocuk(d, 1300, 900, 1.05, secili=k >= 1)
        baloncuk(im, 700, 230, "“Sen bu sınıfın\nyıldızısın!”", F("serif_bi", 58), kuyruk="sol")
        d = ImageDraw.Draw(im)
        if k >= 1:
            metin(d, (1620, 420), "EVET?", F("sans_b", 110), KIRMIZI)
        return im
    metin(d, (CX, 250), "PSİKOLOJİNİN EN ÜNLÜ DENEYLERİ", F("sans_b", 66), KIRMIZI)
    cizgi_alt(d, CX, 320, 900)
    metin(d, (CX, 470), "Bölüm 7", F("serif_i", 80), GRI)
    metin(d, (CX, 620), "Pygmalion Etkisi", F("serif", 150))
    metin(d, (CX, 800), "…ve sonunda bir sürpriz", F("serif_i", 56), GRI)
    return im


def s1(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "1964 · Kaliforniya", F("serif", 92))
    # okul binası
    d.rectangle((260, 420, 900, 860), fill=(222, 170, 140), outline=MUREKKEP, width=8)
    d.polygon([(220, 430), (580, 250), (940, 430)], fill=(170, 90, 70), outline=MUREKKEP)
    d.line([(220, 430), (580, 250), (940, 430)], fill=MUREKKEP, width=8)
    for x in (330, 480, 680, 830):
        d.rectangle((x - 40, 520, x + 40, 620), fill=(200, 225, 240), outline=MUREKKEP, width=5)
    d.rectangle((530, 700, 630, 860), fill=(120, 80, 60), outline=MUREKKEP, width=5)
    metin(d, (580, 360), "OKUL", F("sans_b", 40), (255, 255, 255))
    if k >= 1:
        insan(d, 1250, 880, 1.15, govde_renk=OGRETMEN)
        insan(d, 1620, 880, 1.15, govde_renk=(200, 160, 170))
        metin(d, (1250, 330), "Robert Rosenthal", F("serif", 44))
        metin(d, (1250, 380), "Harvard psikoloğu", F("serif_i", 36), GRI)
        metin(d, (1620, 250), "Lenore Jacobson", F("serif", 44))
        metin(d, (1620, 300), "okul müdürü", F("serif_i", 36), GRI)
    return im


def s2(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        metin(d, (CX, 120), "Önce… farelerle!", F("serif", 90))
        for i, (x, etk) in enumerate([(560, "DÂHİ"), (1460, "SIRADAN")]):
            labirent(d, (x - 360, 260, x + 360, 760))
            fare(d, x - 230 + (330 if (i == 0 and k >= 1) else 60), 690 if i == 0 or k == 0 else 690, 0.8)
            c = ALTIN if i == 0 else GRI
            d.rounded_rectangle((x - 150, 790, x + 150, 860), 20, fill=c, outline=MUREKKEP, width=4)
            metin(d, (x, 825), "“" + etk + "”", F("sans_b", 40), (255, 255, 255))
        if k >= 1:
            metin(d, (CX, 220), "fareler aslında aynıydı", F("serif_i", 46), KIRMIZI)
            simsek(d, 760, 380, 0.9)
        return im
    metin(d, (CX, 330), "Peki aynısı", F("serif", 110))
    metin(d, (CX, 480), "çocuklarda da olur muydu?", F("serif", 100), KIRMIZI)
    for i in range(5):
        cocuk(d, 560 + i * 225, 900, 0.9)
    return im


def s3(k):
    im = kagit(); d = ImageDraw.Draw(im)
    d = kart(im, (560, 160, 1460, 880), fill=KAGIT_B)
    metin(d, (1010, 230), "HARVARD", F("sans_b", 50), KIRMIZI)
    metin(d, (1010, 320), "Kazanılmış Gelişim", F("serif", 70))
    metin(d, (1010, 400), "Testi", F("serif", 70))
    d.line([(620, 460), (1400, 460)], fill=MUREKKEP, width=3)
    for i in range(5):
        y = 530 + i * 64
        d.ellipse((640, y - 16, 672, y + 16), outline=MUREKKEP, width=4)
        d.line([(700, y), (700 + [560, 480, 620, 520, 440][i], y)], fill=ACIK, width=12)
    if k >= 1:
        damga(im, 1010, 560, "SIRADAN ZEKÂ TESTİ", KIRMIZI, 72, -10)
        d = ImageDraw.Draw(im)
        metin(d, (1700, 820), "isim uydurma!", F("serif_i", 48), KIRMIZI)
    return im


def s4(k):
    im = kagit(); d = ImageDraw.Draw(im)
    insan(d, 330, 900, 1.25, kollar="ileri", govde_renk=(200, 160, 170))
    insan(d, 760, 900, 1.25, govde_renk=OGRETMEN)
    d.rectangle((430, 560, 520, 670), fill=(255, 255, 255), outline=MUREKKEP, width=4)
    metin(d, (CX, 120), "Gizli liste", F("serif", 92))
    if k >= 1:
        d = kart(im, (1000, 230, 1780, 860), fill=KAGIT_B)
        metin(d, (1390, 300), "ZEKÂ PATLAMASI YAŞAYACAK:", F("sans_b", 34), KIRMIZI)
        d.line([(1050, 340), (1730, 340)], fill=MUREKKEP, width=3)
        for i, ad in enumerate(["Ayşe K.", "Mehmet T.", "Elif S.", "Can D.", "Zeynep A."]):
            y = 410 + i * 85
            yildiz(d, 1090, y, 22, ALTIN)
            metin(d, (1140, y), ad, F("serif_i", 50), anchor="lm")
    if k >= 2:
        ov = Image.new("RGBA", im.size, (245, 239, 228, 230)); im.paste(ov, (0, 0), ov)
        d = ImageDraw.Draw(im)
        metin(d, (CX, 200), "“Onlar geç açan çiçekler!”", F("serif_bi", 86), MUREKKEP)
        for i in range(5):
            cicek(d, 520 + i * 240, 860, 1.5, acik=i % 2 == 0)
    return im


def s5(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 420), "Ama işin sırrı…", F("serif_i", 130))
        return im
    if k == 1:
        metin(d, (CX, 130), "İsimler tamamen RASTGELE", F("serif", 88), KIRMIZI)
        # kura torbası
        d.ellipse((620, 360, 1060, 860), fill=(200, 170, 120), outline=MUREKKEP, width=8)
        d.rectangle((760, 320, 920, 380), fill=(200, 170, 120), outline=MUREKKEP, width=6)
        for i, (x, y) in enumerate([(1180, 420), (1320, 560), (1220, 720), (1450, 400)]):
            d.rounded_rectangle((x - 80, y - 36, x + 80, y + 36), 10, fill=(255, 255, 255), outline=MUREKKEP, width=4)
            metin(d, (x, y), "?", F("sans_b", 44), KIRMIZI)
        metin(d, (840, 620), "KURA", F("sans_b", 70), (255, 255, 255))
        return im
    baslik(d, "Çocukların %20'si · sadece kurayla", 110, 70)
    for i in range(20):
        r, c = divmod(i, 10)
        cocuk(d, 260 + c * 168, 560 + r * 330, 0.55, secili=i in (2, 7, 11, 16))
    return im


def s6(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        tahta(d, (560, 150, 1460, 480), ["2 + 3 = 5"], 90)
        insan(d, 380, 860, 1.15, kollar="ileri", govde_renk=OGRETMEN)
        for i in range(5):
            cocuk(d, 720 + i * 230, 900, 0.82)
        if k >= 1:
            d = kart(im, (1240, 500, 1880, 610), fill=(253, 238, 232), kenar=KIRMIZI, kw=5)
            metin(d, (1560, 555), "Çocuklara: hiçbir şey", F("serif", 48), KIRMIZI)
        return im
    metin(d, (CX, 120), "Zaman geçti…", F("serif_i", 90))
    d = kart(im, (710, 240, 1310, 860), fill=KAGIT_B)
    d.rectangle((710, 240, 1310, 360), fill=KIRMIZI)
    for x in (800, 1220):
        d.ellipse((x - 18, 210, x + 18, 270), fill=MUREKKEP)
    metin(d, (1010, 300), "TAKVİM", F("sans_b", 44), (255, 255, 255))
    metin(d, (1010, 590), "8", F("sans_b", 280), KIRMIZI)
    metin(d, (1010, 780), "AY", F("sans_b", 90))
    return im


def s7(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 120), "Aynı test, tekrar", F("serif", 92))
        for i in range(4):
            x = 400 + i * 400
            d = kart(im, (x - 140, 320, x + 140, 700), fill=KAGIT_B, golge=i == 0)
            for j in range(4):
                d.line([(x - 100, 400 + j * 70), (x + 100, 400 + j * 70)], fill=ACIK, width=10)
            d.line([(x + 60, 760), (x + 150, 640)], fill=MUREKKEP, width=10)
        return im
    metin(d, (CX, 420), "Ve sonuçlar…", F("serif_i", 140))
    metin(d, (CX, 620), "inanılmazdı", F("serif", 110), KIRMIZI)
    return im


def s8(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k < 2:
        baslik(d, "8 ayda zekâ puanı artışı · 1. sınıf", 110, 66)
        tab = 820
        d.line([(300, tab), (1720, tab)], fill=MUREKKEP, width=5)
        veriler = [("“Seçilmiş”", 27.4, ALTIN, "+27"), ("Diğerleri", 12, GRI, "+12")]
        for i, (t, v, c, et) in enumerate(veriler):
            if i == 1 and k < 1:
                break
            x = 700 + i * 620
            h = v * 18
            d.rectangle((x - 140, tab - h, x + 140, tab), fill=c, outline=MUREKKEP, width=5)
            metin(d, (x, tab - h - 60), et, F("sans_b", 90), KIRMIZI if i == 0 else MUREKKEP)
            metin(d, (x, tab + 50), t, F("serif", 50))
        return im
    metin(d, (CX, 140), "Bir çocuk…", F("serif_i", 86))
    for i, (v, c, x) in enumerate([("61", GRI, 560), ("106", YESIL, 1460)]):
        d = kart(im, (x - 300, 290, x + 300, 840), fill=KAGIT_B, kenar=c, kw=6)
        metin(d, (x, 360), "önce" if i == 0 else "sonra", F("serif_i", 50), GRI)
        metin(d, (x, 590), v, F("sans_b", 230), c)
        metin(d, (x, 770), "zekâ puanı", F("serif", 52))
    d.line([(900, 565), (1110, 565)], fill=KIRMIZI, width=14)
    d.polygon([(1110, 530), (1170, 565), (1110, 600)], fill=KIRMIZI)
    return im


def s9(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 420), "Peki nasıl oldu bu?", F("serif", 120))
        metin(d, (CX, 600), "?", F("serif", 200), KIRMIZI)
        return im
    insan(d, 380, 900, 1.25, kollar="ileri", govde_renk=OGRETMEN)
    cocuk(d, 760, 900, 0.85, secili=True)
    for i, t in enumerate(["daha çok gülümsedi", "daha çok soru sordu", "cevap için daha uzun bekledi"]):
        y = 250 + i * 120
        d = kart(im, (1000, y - 52, 1840, y + 52), fill=(236, 245, 238), kenar=YESIL, kw=5)
        metin(d, (1050, y), "✓  " + t, F("serif", 48), anchor="lm")
    metin(d, (1420, 120), "farkında olmadan…", F("serif_i", 56), GRI)
    if k >= 2:
        for i in range(3):
            cicek(d, 1150 + i * 270, 900, 0.8 + i * 0.2)
        d.line([(1080, 900), (1840, 900)], fill=MUREKKEP, width=5)
    return im


def s10(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 190), "PYGMALION ETKİSİ", F("sans_b", 110), KIRMIZI)
    cizgi_alt(d, CX, 280, 1000)
    metin(d, (CX, 400), "“Birinden ne beklersen, onu alırsın.”", F("serif_bi", 66))
    if k >= 1:
        for i in range(5):
            x = 560 + i * 200
            c = [KIRMIZI, YESIL, ALTIN, OGRETMEN, (200, 160, 150)][i]
            d.rounded_rectangle((x, 520 - (i % 2) * 20, x + 160, 860), 12, fill=c, outline=MUREKKEP, width=5)
            metin(d, (x + 80, 690), "1968", F("sans_b", 34), (255, 255, 255))
        metin(d, (1700, 620), "dünyanın her\nyerinde\nokutuldu", F("serif_i", 44), GRI, align="center")
    return im


def s11(k):
    im = kagit(); d = ImageDraw.Draw(im)
    if k == 0:
        metin(d, (CX, 400), "Ama işin aslı…", F("serif_i", 120))
        metin(d, (CX, 560), "bu kadar parlak değilmiş", F("serif", 90), KIRMIZI)
        return im
    insan(d, 380, 900, 1.3, govde_renk=(120, 110, 100))
    metin(d, (380, 300), "Robert Thorndike", F("serif", 44))
    # büyüteç
    d.ellipse((470, 470, 610, 610), outline=MUREKKEP, width=12)
    d.line([(495, 595), (440, 660)], fill=MUREKKEP, width=18)
    if k >= 2:
        d = kart(im, (760, 180, 1800, 860), fill=KAGIT_B)
        metin(d, (1280, 240), "TEST PUANLARI", F("sans_b", 40), GRI)
        d.line([(810, 280), (1750, 280)], fill=MUREKKEP, width=3)
        for i, (ad, v, kotu) in enumerate([("Öğrenci 1", "102", False), ("Öğrenci 2", "0", True), ("Öğrenci 3", "98", False),
                                           ("Öğrenci 4", "210", True), ("Sınıf ort.", "31", True)]):
            y = 340 + i * 80
            if kotu:
                d.rectangle((830, y - 34, 1730, y + 34), fill=(255, 225, 215))
            metin(d, (870, y), ad, F("serif_i", 48), anchor="lm")
            metin(d, (1690, y), v, F("sans_b", 52), KIRMIZI if kotu else MUREKKEP, anchor="rm")
    if k >= 3:
        damga(im, 1280, 790, "ÖLÇÜM BOZUK", KIRMIZI, 80, -9)
    return im


def s12(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 120), "Yüzlerce tekrar deneyi", F("serif", 88))
    if k == 0:
        for i in range(12):
            r, c = divmod(i, 6)
            x = 330 + c * 272; y = 300 + r * 300
            d = kart(im, (x - 100, y, x + 100, y + 240), fill=KAGIT_B, golge=False, kw=3)
            for j in range(4):
                d.line([(x - 70, y + 50 + j * 45), (x + 70, y + 50 + j * 45)], fill=ACIK, width=8)
        return im
    tab = 820
    d.line([(300, tab), (1100, tab)], fill=MUREKKEP, width=5)
    for i, (t, v, c) in enumerate([("ilk deney", 27, ALTIN), ("tekrarlar", 4, YESIL)]):
        x = 500 + i * 380
        h = v * 18
        d.rectangle((x - 110, tab - h, x + 110, tab), fill=c, outline=MUREKKEP, width=5)
        metin(d, (x, tab + 50), t, F("serif", 46))
    metin(d, (880, tab - 160), "çok daha küçük", F("serif_i", 46), KIRMIZI)
    if k >= 2:
        d = kart(im, (1200, 300, 1820, 840), fill=(253, 238, 232), kenar=KIRMIZI, kw=5)
        metin(d, (1510, 380), "En güçlü olduğu an:", F("serif_i", 46), GRI)
        metin(d, (1510, 560), "İLK", F("sans_b", 150), KIRMIZI)
        metin(d, (1510, 720), "haftalar", F("serif", 70))
    return im


def s13(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 330), "Beklenti mucize yaratmıyor…", F("serif", 90), GRI)
    if k >= 1:
        metin(d, (CX, 520), "…ama gerçek.", F("serif", 130), KIRMIZI)
    if k >= 2:
        for i, t in enumerate(["küçük", "sessiz", "her gün"]):
            x = 560 + i * 450
            d = kart(im, (x - 190, 700, x + 190, 840), fill=KAGIT_B, kenar=ALTIN, kw=5)
            metin(d, (x, 770), t, F("serif_i", 64))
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
    ders_bas(d, 1, "Beklentin sızar")
    insan(d, 600, 900, 1.3, govde_renk=OGRETMEN)
    # sızan beklenti dalgaları
    for i in range(3):
        d.arc((640 + i * 70, 380 - i * 50, 840 + i * 70, 620 + i * 50), 300, 60, fill=KIRMIZI, width=6)
    if k >= 1:
        cocuk(d, 1450, 900, 1.0)
        baloncuk(im, 1120, 280, "söylemesen bile\nsesinden ve yüzünden anlar", F("serif_i", 46), kuyruk="sag")
    return im


def s16(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 2, "İnsanları yükselt")
    for i, x in enumerate([520, 1010, 1500]):
        cocuk(d, x, 900, 1.1, secili=k >= 1)
    if k >= 1:
        baloncuk(im, 640, 300, "“Sen yaparsın!”", F("serif_bi", 64), kuyruk="sol")
        d = ImageDraw.Draw(im)
        metin(d, (1450, 340), "küçük bir inanç,\nbüyük bir adım", F("serif_i", 48), GRI, align="center")
    return im


def s17(k):
    im = kagit(); d = ImageDraw.Draw(im)
    ders_bas(d, 3, "Kendi listeni kendin yaz")
    d = kart(im, (300, 300, 980, 860), fill=KAGIT_B)
    metin(d, (640, 370), "BENİM LİSTEM", F("sans_b", 44), KIRMIZI)
    d.line([(350, 410), (930, 410)], fill=MUREKKEP, width=3)
    yildiz(d, 400, 490, 24, ALTIN)
    metin(d, (450, 490), "Ben", F("serif_i", 56), anchor="lm")
    for j in range(3):
        d.line([(380, 590 + j * 80), (900, 590 + j * 80)], fill=ACIK, width=8)
    if k >= 1:
        insan(d, 1450, 900, 1.3, kollar="yukari", govde_renk=SECILI)
        metin(d, (1450, 260), "Kimse seçmediyse…", F("serif_i", 52), GRI)
        metin(d, (1450, 340), "kendini seç!", F("serif", 64), KIRMIZI)
    return im


def s18(k):
    im = kagit(); d = ImageDraw.Draw(im)
    metin(d, (CX, 140), "SIRADAKİ BÖLÜM", F("sans_b", 44), KIRMIZI)
    metin(d, (CX, 250), "Festinger · Bilişsel Çelişki" if k >= 1 else "Sıkıcı iş, 1 dolar…", F("serif", 92 if k >= 1 else 86))
    for i, (x, para, mutlu) in enumerate([(620, "$1", True), (1400, "$20", False)]):
        insan(d, x, 880, 1.15, govde_renk=(200, 225, 205) if mutlu else (220, 200, 190))
        d = kart(im, (x + 90, 420, x + 300, 540), fill=(236, 245, 238), kenar=YESIL, kw=5)
        metin(d, (x + 195, 480), para, F("sans_b", 66), YESIL)
        if k >= 1:
            metin(d, (x, 920 - 20), "“Çok eğlenceliydi!”" if mutlu else "“Sıkıcıydı.”", F("serif_i", 42), GRI)
    if k >= 1:
        metin(d, (CX, 600), "?", F("serif", 200), KIRMIZI)
    return im


SAHNELER = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18]
