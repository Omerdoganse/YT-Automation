"""Motion Canvas projesini başsız Chrome'da render eder (RENDER düğmesi), bitince çıkar."""
import asyncio, sys, os, time, glob
from playwright.async_api import async_playwright
CIKTI = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/mc/output'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome',
                                    args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 1400, 'height': 800})
        hatalar = []
        pg.on('console', lambda m: m.type in ('error',) and 'ERR_TUNNEL' not in m.text and hatalar.append(m.text[:300]))
        pg.on('pageerror', lambda e: hatalar.append(str(e)[:300]))
        await pg.goto('http://127.0.0.1:9000/', wait_until='networkidle')
        await pg.wait_for_timeout(2500)
        t0 = time.time()
        await pg.get_by_role('button', name='RENDER').click()
        son, sabit = -1, 0
        while True:
            await pg.wait_for_timeout(3000)
            n = len(glob.glob(os.path.join(CIKTI, '**', '*.png'), recursive=True))
            metin = await pg.get_by_role('button', name='RENDER').count()
            print(f'{time.time()-t0:5.0f}s kare={n}', flush=True)
            if hatalar:
                print('HATA:', hatalar[-3:]); break
            if n == son:
                sabit += 1
                if sabit >= 3 and metin:
                    break
            else:
                sabit = 0
            son = n
        await b.close()
asyncio.run(main())
