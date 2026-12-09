import sys, os, subprocess, shutil
from yap import *
from kel2 import M, A, oku

def gizem_karti(ad, path):
    """1920x1080 'sonuç gizli' kartı."""
    im = Image.new('RGB', (1920, 1080), KAGIT)
    a = np.array(im).astype(np.float32) + np.random.default_rng(5).normal(0, 3, (1080, 1920, 1))
    im = Image.fromarray(np.clip(a, 0, 255).astype('uint8')); d = ImageDraw.Draw(im)
    for x, y, s, c in [(160, 160, 24, ALTIN), (1760, 200, 20, YESIL), (150, 900, 20, YESIL), (1780, 880, 26, ALTIN)]:
        yildiz(d, x, y, s, c)
    if ad == 'robberscave':
        d.text((960, 150), "NEFRETİ NE BİTİRDİ?", font=F("sans_b", 66), fill=MUREKKEP, anchor="mm")
        for (x0, x1, bas, ic) in [(200, 900, "İşe yarayan tek yol", "???"), (1020, 1720, "Arşivden çıkan sır", "???")]:
            d.rounded_rectangle((x0, 280, x1, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
            d.text(((x0 + x1) // 2, 350), bas, font=F("serif_i", 46), fill=GRI, anchor="mm")
            d.text(((x0 + x1) // 2, 590), ic, font=F("black", 210), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
            kx, ky = x1 - 70, 310
            d.rounded_rectangle((kx - 34, ky, kx + 34, ky + 52), 8, fill=MUREKKEP)
            d.arc((kx - 24, ky - 34, kx + 24, ky + 18), 180, 360, fill=MUREKKEP, width=9)
        d.text((960, 905), "cevap tam bölümde", font=F("sans_b", 46), fill=MUREKKEP, anchor="mm")
        im.save(path); return
    if ad == 'sahteani':
        d.text((960, 150), "KAÇ KİŞİ KANDI?", font=F("sans_b", 66), fill=MUREKKEP, anchor="mm")
        for (x0, x1, bas, ic) in [(200, 900, "1995 · “Hatırlayanlar”", "%??"), (1020, 1720, "Yıllar sonra ortaya çıkan", "???")]:
            d.rounded_rectangle((x0, 280, x1, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
            d.text(((x0 + x1) // 2, 350), bas, font=F("serif_i", 46), fill=GRI, anchor="mm")
            d.text(((x0 + x1) // 2, 590), ic, font=F("black", 210), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
            kx, ky = x1 - 70, 310
            d.rounded_rectangle((kx - 34, ky, kx + 34, ky + 52), 8, fill=MUREKKEP)
            d.arc((kx - 24, ky - 34, kx + 24, ky + 18), 180, 360, fill=MUREKKEP, width=9)
        d.text((960, 905), "cevap tam bölümde", font=F("sans_b", 46), fill=MUREKKEP, anchor="mm")
        im.save(path); return
    if ad == 'goril':
        d.text((960, 150), "KAÇ KİŞİ GORİLİ GÖRMEDİ?", font=F("sans_b", 62), fill=MUREKKEP, anchor="mm")
        for (x0, x1, bas) in [(200, 900, "İzleyiciler · 1999"), (1020, 1720, "Radyologlar · 2013")]:
            d.rounded_rectangle((x0, 280, x1, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
            d.text(((x0 + x1) // 2, 350), bas, font=F("serif_i", 46), fill=GRI, anchor="mm")
            d.text(((x0 + x1) // 2, 590), "%??", font=F("black", 210), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
            kx, ky = x1 - 70, 310
            d.rounded_rectangle((kx - 34, ky, kx + 34, ky + 52), 8, fill=MUREKKEP)
            d.arc((kx - 24, ky - 34, kx + 24, ky + 18), 180, 360, fill=MUREKKEP, width=9)
        d.text((960, 905), "cevap tam bölümde", font=F("sans_b", 46), fill=MUREKKEP, anchor="mm")
        im.save(path); return
    if ad == 'pygmalion':
        d.text((960, 150), "8 AYDA ZEKÂLARI NE KADAR ARTTI?", font=F("sans_b", 60), fill=MUREKKEP, anchor="mm")
        for (x0, x1, bas) in [(200, 900, "“Dâhi” denen çocuklar"), (1020, 1720, "Diğer çocuklar")]:
            d.rounded_rectangle((x0, 280, x1, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
            d.text(((x0 + x1) // 2, 350), bas, font=F("serif_i", 46), fill=GRI, anchor="mm")
            d.text(((x0 + x1) // 2, 590), "+??", font=F("black", 210), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
            kx, ky = x1 - 70, 310
            d.rounded_rectangle((kx - 34, ky, kx + 34, ky + 52), 8, fill=MUREKKEP)
            d.arc((kx - 24, ky - 34, kx + 24, ky + 18), 180, 360, fill=MUREKKEP, width=9)
        d.text((960, 905), "cevap tam bölümde", font=F("sans_b", 46), fill=MUREKKEP, anchor="mm")
        im.save(path); return
    if ad == 'rosenhan':
        d.text((960, 150), "ARŞİVDE NE BULUNDU?", font=F("sans_b", 66), fill=MUREKKEP, anchor="mm")
        d.rounded_rectangle((330, 300, 1590, 880), 30, fill=(232, 210, 160), outline=MUREKKEP, width=6)
        d.rounded_rectangle((330, 250, 800, 320), 18, fill=(232, 210, 160), outline=MUREKKEP, width=6)
        d.text((565, 288), "ROSENHAN · 1973", font=F("sans_b", 36), fill=MUREKKEP, anchor="mm")
        d.text((960, 470), "GİZLİ DOSYALAR", font=F("black", 110), fill=KIRMIZI, anchor="mm", stroke_width=6, stroke_fill=MUREKKEP)
        for i, w in enumerate([760, 680, 720]):
            d.rounded_rectangle((960 - w // 2, 590 + i * 70, 960 + w // 2, 630 + i * 70), 10, fill=MUREKKEP)
        d.text((960, 830), "cevap tam bölümde", font=F("sans_b", 44), fill=MUREKKEP, anchor="mm")
        kx, ky = 1480, 360
        d.rounded_rectangle((kx - 50, ky, kx + 50, ky + 76), 12, fill=MUREKKEP)
        d.arc((kx - 34, ky - 50, kx + 34, ky + 26), 180, 360, fill=MUREKKEP, width=12)
        im.save(path); return
    if ad == 'celiski':
        d.text((960, 150), "KİM KENDİ YALANINA İNANDI?", font=F("sans_b", 62), fill=MUREKKEP, anchor="mm")
        d.rounded_rectangle((200, 280, 820, 860), 30, fill=(252, 249, 243), outline=MUREKKEP, width=5)
        d.text((510, 350), "1959", font=F("serif_i", 46), fill=GRI, anchor="mm")
        d.rounded_rectangle((260, 450, 490, 600), 20, fill=(236, 245, 238), outline=YESIL, width=6)
        d.text((375, 525), "1 $", font=F("sans_b", 70), fill=YESIL, anchor="mm")
        d.rounded_rectangle((530, 450, 760, 600), 20, fill=(255, 244, 220), outline=ALTIN, width=6)
        d.text((645, 525), "20 $", font=F("sans_b", 70), fill=ALTIN, anchor="mm")
        d.text((510, 720), "hangisi?", font=F("serif", 80), fill=MUREKKEP, anchor="mm")
        d.rounded_rectangle((960, 280, 1720, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
        d.text((1340, 350), "2024 · 5.000 kişi", font=F("serif_i", 46), fill=GRI, anchor="mm")
        d.text((1340, 590), "???", font=F("black", 230), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
        d.text((1340, 790), "cevap tam bölümde", font=F("sans_b", 44), fill=MUREKKEP, anchor="mm")
        kx, ky = 1640, 330
        d.rounded_rectangle((kx - 40, ky, kx + 40, ky + 60), 10, fill=MUREKKEP)
        d.arc((kx - 28, ky - 40, kx + 28, ky + 20), 180, 360, fill=MUREKKEP, width=10)
        im.save(path); return
    if ad == 'marshmallow':
        d.text((960, 150), "BİLDİĞİMİZ HER ŞEY DEĞİŞTİ", font=F("sans_b", 64), fill=MUREKKEP, anchor="mm")
        d.rounded_rectangle((200, 280, 820, 860), 30, fill=(252, 249, 243), outline=MUREKKEP, width=5)
        d.text((510, 350), "Eskiden", font=F("serif_i", 46), fill=GRI, anchor="mm")
        d.text((510, 520), "Sabır =", font=F("serif", 110), fill=MUREKKEP, anchor="mm")
        d.text((510, 660), "Başarı", font=F("serif", 110), fill=MUREKKEP, anchor="mm")
        d.line([(260, 760), (760, 420)], fill=KIRMIZI, width=14)
        d.rounded_rectangle((960, 280, 1720, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
        d.text((1340, 350), "2012'den sonra", font=F("serif_i", 46), fill=GRI, anchor="mm")
        d.text((1340, 590), "???", font=F("black", 230), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
        d.text((1340, 790), "cevap tam bölümde", font=F("sans_b", 44), fill=MUREKKEP, anchor="mm")
        kx, ky = 1640, 330
        d.rounded_rectangle((kx - 40, ky, kx + 40, ky + 60), 10, fill=MUREKKEP)
        d.arc((kx - 28, ky - 40, kx + 28, ky + 20), 180, 360, fill=MUREKKEP, width=10)
        im.save(path); return
    if ad == 'seyirci':
        d.text((960, 150), "DUMANI KAÇ KİŞİ HABER VERDİ?", font=F("sans_b", 62), fill=MUREKKEP, anchor="mm")
        for (x0, x1, bas) in [(200, 900, "Odada yalnızken"), (1020, 1720, "Kalabalık odada")]:
            d.rounded_rectangle((x0, 280, x1, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
            d.text(((x0 + x1) // 2, 350), bas, font=F("serif_i", 46), fill=GRI, anchor="mm")
            d.text(((x0 + x1) // 2, 590), "%??", font=F("black", 210), fill=KIRMIZI, anchor="mm", stroke_width=8, stroke_fill=MUREKKEP)
            kx, ky = x1 - 70, 310
            d.rounded_rectangle((kx - 34, ky, kx + 34, ky + 52), 8, fill=MUREKKEP)
            d.arc((kx - 24, ky - 34, kx + 24, ky + 18), 180, 360, fill=MUREKKEP, width=9)
        d.text((960, 905), "cevap tam bölümde", font=F("sans_b", 46), fill=MUREKKEP, anchor="mm")
        im.save(path); return
    if ad == 'stanford':
        d.text((960, 150), "YILLAR SONRA ORTAYA ÇIKAN GERÇEK", font=F("sans_b", 62), fill=MUREKKEP, anchor="mm")
        # arşiv dosyası
        d.rounded_rectangle((330, 300, 1590, 880), 30, fill=(232, 210, 160), outline=MUREKKEP, width=6)
        d.rounded_rectangle((330, 250, 760, 320), 18, fill=(232, 210, 160), outline=MUREKKEP, width=6)
        d.text((545, 288), "ARŞİV · 1971", font=F("sans_b", 36), fill=MUREKKEP, anchor="mm")
        d.text((960, 470), "GİZLİ KAYITLAR", font=F("black", 110), fill=KIRMIZI, anchor="mm", stroke_width=6, stroke_fill=MUREKKEP)
        for i, w in enumerate([760, 680, 720]):
            d.rounded_rectangle((960 - w // 2, 590 + i * 70, 960 + w // 2, 630 + i * 70), 10, fill=MUREKKEP)
        d.text((960, 830), "cevap tam bölümde", font=F("sans_b", 44), fill=MUREKKEP, anchor="mm")
        kx, ky = 1480, 360
        d.rounded_rectangle((kx - 50, ky, kx + 50, ky + 76), 12, fill=MUREKKEP)
        d.arc((kx - 34, ky - 50, kx + 34, ky + 26), 180, 360, fill=MUREKKEP, width=12)
        im.save(path); return
    if ad == 'milgram':
        d.text((960, 150), "KAÇ KİŞİ 450 VOLTA KADAR GİTTİ?", font=F("sans_b", 58), fill=MUREKKEP, anchor="mm")
        # tahmin kartı
        d.rounded_rectangle((200, 280, 820, 860), 30, fill=(252, 249, 243), outline=MUREKKEP, width=5)
        d.text((510, 350), "Psikiyatristlerin tahmini", font=F("serif_i", 44), fill=GRI, anchor="mm")
        d.text((510, 560), "%0,1", font=F("serif", 180), fill=MUREKKEP, anchor="mm")
        d.text((510, 730), "binde bir", font=F("serif", 60), fill=GRI, anchor="mm")
        x0, x1, bas = 960, 1720, "Gerçek sonuç"
    else:
        d.text((960, 150), "KAÇ KİŞİ YANLIŞA UYDU?", font=F("sans_b", 64), fill=MUREKKEP, anchor="mm")
        d.rounded_rectangle((200, 280, 820, 860), 30, fill=(252, 249, 243), outline=MUREKKEP, width=5)
        d.text((510, 350), "Tek başına", font=F("serif_i", 44), fill=GRI, anchor="mm")
        d.text((510, 560), "%1'den az", font=F("serif", 120), fill=YESIL, anchor="mm")
        d.text((510, 730), "hata yaptı", font=F("serif", 60), fill=GRI, anchor="mm")
        x0, x1, bas = 960, 1720, "Grupla birlikte"
    d.rounded_rectangle((x0, 280, x1, 860), 30, fill=(253, 238, 232), outline=KIRMIZI, width=8)
    d.text(((x0 + x1) // 2, 350), bas, font=F("serif_i", 44), fill=GRI, anchor="mm")
    d.text(((x0 + x1) // 2, 590), "%??", font=F("black", 230), fill=KIRMIZI, anchor="mm",
           stroke_width=8, stroke_fill=MUREKKEP)
    d.text(((x0 + x1) // 2, 780), "cevap tam bölümde", font=F("sans_b", 44), fill=MUREKKEP, anchor="mm")
    # kilit simgesi
    kx, ky = (x0 + x1) // 2 + 300, 330
    d.rounded_rectangle((kx - 40, ky, kx + 40, ky + 60), 10, fill=MUREKKEP)
    d.arc((kx - 28, ky - 40, kx + 28, ky + 20), 180, 360, fill=MUREKKEP, width=10)
    im.save(path)

def klip(ad, i, src, dur, uzun, maxlen=None):
    out = f'{ad}2/c{i:02d}.mp4'
    vf_ortak = f'scale={FW}:-2,pad={FW}:{FH}:0:(oh-ih)/2:color=0xF5EFE4'
    if src == 'kart':
        z = f'(1+0.10*t/{dur:.3f})'
        cmd = ['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-framerate', '30', '-i', f'{ad}2/kart.png',
               '-vf', f"scale=w='2*trunc(1920*{z}/2)':h='2*trunc(1080*{z}/2)':eval=frame,crop=1920:1080,crop=1920:930:0:75,{vf_ortak},format=yuv420p",
               '-t', f'{dur:.3f}']
    else:
        L = min(dur, maxlen or dur)
        cmd = ['ffmpeg', '-y', '-v', 'error', '-ss', f'{src:.3f}', '-i', uzun, '-an',
               '-vf', f'crop=1920:930:0:0,{vf_ortak},fps=30,tpad=stop_mode=clone:stop_duration={max(0, dur - L) + 0.1:.3f},format=yuv420p',
               '-t', f'{dur:.3f}']
    subprocess.run(cmd + ['-r', '30', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', out], check=True)
    return out

def yap2(ad, uzun, kel, plan, cta_bas, mp3, baslik, bolum):
    os.makedirs(f'{ad}2', exist_ok=True)
    arka(baslik, bolum).save(f'{ad}2/arka.png'); maske().save(f'{ad}2/maske.png'); cta_png(f'{ad}2/cta.png')
    gizem_karti(ad, f'{ad}2/kart.png')
    sure = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3],
                                capture_output=True, text=True).stdout)
    toplam = sure + 0.8
    sinirlar = [p[0] for p in plan] + [toplam]
    klipler = []
    for i, (t0, src, mx) in enumerate(plan):
        klipler.append(klip(ad, i, src, sinirlar[i + 1] - t0, uzun, mx))
    open(f'{ad}2/liste.txt', 'w').write(''.join(f"file '{os.path.basename(k)}'\n" for k in klipler))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{ad}2/liste.txt', '-c', 'copy', f'{ad}2/orta.mp4'], check=True)
    for w in kel:
        if w['t'][-1] in '.!?' or w['t'].endswith(('...', '".', '"!')): w['kes'] = True
    ass(kel, f'{ad}2/alt.ass', cta_bas)
    son = f'{OUT}/BirAdim_Shorts_{ad}.mp4'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-framerate', '30', '-i', f'{ad}2/arka.png', '-i', f'{ad}2/orta.mp4',
        '-loop', '1', '-i', f'{ad}2/maske.png', '-loop', '1', '-i', f'{ad}2/cta.png', '-i', mp3,
        '-filter_complex',
        f'[1:v]format=rgba[o];[2:v]format=gray,scale={FW}:{FH}[m];[o][m]alphamerge[om];'
        f'[0:v][om]overlay={FX}:{FY}:shortest=1[b];'
        f'[3:v]format=rgba,fade=t=in:st={cta_bas:.3f}:d=0.3:alpha=1[c];[b][c]overlay=0:0:enable=\'gte(t,{cta_bas:.3f})\'[b2];'
        f'[b2]subtitles={ad}2/alt.ass,format=yuv420p[v];'
        f'[4:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={toplam:.3f},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]',
        '-map', '[v]', '-map', '[a]', '-t', f'{toplam:.3f}', '-r', '30', '-c:v', 'libx264', '-preset', 'veryfast',
        '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', f'{ad}2/tmp.mp4'], check=True)
    shutil.copy(f'{ad}2/tmp.mp4', son)
    print(ad, round(toplam, 2))

if __name__ == '__main__' and sys.argv[1] == 'milgram':
    plan = [(0.0, 57.0, 3.4), (2.1, 48.0, 4.2), (6.05, 61.0, 5.3), (10.3, 52.5, 3.7), (13.25, 80.0, 2.3),
            (15.6, 82.8, 2.8), (17.25, 108.0, 3.9), (18.9, 112.2, 2.8), (21.72, 'kart', None)]
    yap2('milgram', OUT + '/BirAdim_B01_Milgram.mp4', oku(M), plan, 24.78, 'v2_milgram.mp3',
         ["BU DÜĞMEYE", "BASAR MIYDIN?"], "Bölüm 1 · Milgram İtaat Deneyi")
elif __name__ == '__main__' and sys.argv[1] == 'asch':
    plan = [(0.0, 2.0, 3.2), (3.15, 62.8, 1.9), (5.1, 6.2, 3.5), (8.5, 65.0, 5.9), (15.6, 71.1, 2.5),
            (19.95, 'kart', None)]
    yap2('asch', OUT + '/BirAdim_B02_Asch.mp4', oku(A), plan, 25.6, 'v2_asch.mp3',
         ["SEN NE", "DERDİN?"], "Bölüm 2 · Asch Uyum Deneyi")

if __name__ == '__main__' and sys.argv[1] == 'stanford':
    from kel2 import S
    plan = [(0.0, 2.0, 8.8), (4.8, 31.1, 4.8), (7.75, 36.5, 4.2), (11.7, 61.3, 1.8), (13.6, 63.7, 5.2),
            (17.55, 73.0, 4.0), (20.3, 85.7, 4.0), (23.6, 116.6, 2.1), (25.5, 'kart', None)]
    yap2('stanford', OUT + '/BirAdim_B03_Stanford.mp4', oku(S), plan, 27.76, 'v2_stanford.mp3',
         ["6 GÜNDE NE", "OLDU?"], "Bölüm 3 · Stanford Hapishane Deneyi")

if __name__ == '__main__' and sys.argv[1] == 'seyirci':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_seyirci.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 1.0, 9.0), (4.0, 5.0, 5.3), (7.1, 10.7, 1.8), (9.3, 56.2, 3.1), (12.7, 61.5, 4.8),
            (17.0, 81.8, 4.0), (22.5, 'kart', None)]
    yap2('seyirci', OUT + '/BirAdim_B04_Seyirci.mp4', kel, plan, 26.82, 'v2_seyirci.mp3',
         ["KALABALIKTA", "KİM YARDIM EDER?"], "Bölüm 4 · Seyirci Etkisi")

if __name__ == '__main__' and sys.argv[1] == 'marshmallow':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_marshmallow.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 1.0, 8.5), (2.7, 36.1, 4.2), (7.0, 9.9, 0.8), (8.2, 66.0, 5.0), (11.6, 71.4, 3.7),
            (14.8, 82.0, 4.2), (18.3, 'kart', None)]
    yap2('marshmallow', OUT + '/BirAdim_B05_Marshmallow.mp4', kel, plan, 21.6, 'v2_marshmallow.mp3',
         ["BAŞARININ SIRRI", "BU MU?"], "Bölüm 5 · Marshmallow Testi")

if __name__ == '__main__' and sys.argv[1] == 'rosenhan':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_rosenhan.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 0.5, 4.0), (4.7, 4.9, 2.0), (6.9, 36.0, 6.1), (10.6, 49.3, 2.9), (14.0, 85.0, 4.2),
            (17.4, 91.0, 4.6), (19.6, 96.1, 2.6), (22.0, 108.5, 2.3), (24.6, 'kart', None)]
    yap2('rosenhan', OUT + '/BirAdim_B06_Rosenhan.mp4', kel, plan, 24.6, 'v2_rosenhan.mp3',
         ["SAĞLIKLIYDILAR", "AMA..."], "Bölüm 6 · Rosenhan Deneyi")

if __name__ == '__main__' and sys.argv[1] == 'pygmalion':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_pygmalion.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 0.5, 4.6), (4.6, 9.0, 4.4), (9.0, 54.5, 4.0), (13.0, 66.7, 2.6), (15.6, 70.3, 2.1),
            (17.9, 104.8, 2.6), (20.6, 'kart', None)]
    yap2('pygmalion', OUT + '/BirAdim_B07_Pygmalion.mp4', kel, plan, 20.85, 'v2_pygmalion.mp3',
         ["SANA İNANSALAR", "NE OLURDU?"], "Bölüm 7 · Pygmalion Etkisi")

if __name__ == '__main__' and sys.argv[1] == 'celiski':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_celiski.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 1.0, 3.4), (3.4, 49.0, 4.1), (7.5, 59.0, 3.4), (10.9, 9.0, 2.4), (13.3, 17.5, 3.2),
            (16.7, 142.5, 5.3), (22.05, 'kart', None)]
    yap2('celiski', OUT + '/BirAdim_B08_Celiski.mp4', kel, plan, 22.05, 'v2_celiski.mp3',
         ["1 DOLAR MI,", "20 DOLAR MI?"], "Bölüm 8 · Bilişsel Çelişki")

if __name__ == '__main__' and sys.argv[1] == 'goril':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_goril.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 1.0, 4.3), (4.3, 44.6, 4.4), (8.7, 52.2, 2.3), (11.0, 60.6, 2.3), (13.3, 105.5, 4.4),
            (17.7, 'kart', None)]
    yap2('goril', OUT + '/BirAdim_B09_Goril.mp4', kel, plan, 18.65, 'v2_goril.mp3',
         ["GORİLİ", "GÖRDÜN MÜ?"], "Bölüm 9 · Görünmez Goril")

if __name__ == '__main__' and sys.argv[1] == 'sahteani':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_sahteani.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 0.5, 3.6), (3.7, 18.6, 3.4), (7.1, 29.6, 4.4), (11.5, 36.5, 2.3), (13.8, 41.0, 4.2),
            (18.0, 50.3, 2.9), (20.9, 59.4, 3.2), (24.1, 'kart', None)]
    yap2('sahteani', OUT + '/BirAdim_B10_SahteAnilar.mp4', kel, plan, 28.2, 'v2_sahteani.mp3',
         ["HİÇ YAŞANMADI", "AMA..."], "Bölüm 10 · Sahte Anılar")

if __name__ == '__main__' and sys.argv[1] == 'robberscave':
    import json
    kel = [{'t': x['text'], 's': x['start'], 'e': x['end']} for x in json.load(open('kel_robberscave.json')) if not x['text'].startswith('[')]
    plan = [(0.0, 29.6, 3.5), (3.5, 33.0, 2.1), (5.6, 43.8, 2.0), (7.6, 48.6, 2.2), (9.8, 57.4, 2.0),
            (11.8, 59.2, 1.8), (13.6, 69.5, 3.4), (17.0, 80.0, 2.6), (19.6, 'kart', None), (22.3, 155.0, 2.7),
            (25.0, 'kart', None)]
    yap2('robberscave', OUT + '/BirAdim_B11_RobbersCave.mp4', kel, plan, 25.4, 'v2_robberscave.mp3',
         ["NEFRETİ NE", "BİTİRDİ?"], "Bölüm 11 · Robbers Cave Deneyi")
