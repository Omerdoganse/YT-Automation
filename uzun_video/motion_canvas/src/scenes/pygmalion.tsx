import {makeScene2D, Circle, Line, Node, Rect, Txt} from '@motion-canvas/2d';
import {createRef, all, chain, delay, sequence, waitFor, linear, easeOutCubic, easeInOutCubic, easeOutBack, useTime,
  ThreadGenerator, createRefArray, loop} from '@motion-canvas/core';
import {R, SERIF, SANS, until, Yazi, Kisi, Yildiz, Kart, Damga, pat, belir, buyu, say, yaz, Tahta, Cicek, cicekAc,
  Balon, baslikGel} from '../lib';
import zaman from '../zaman.json';

type Z = {a: number; b: number; ts: number[]};
const SAH: Z[] = (zaman as any).sahne;

function Baslik(p: {txt: string; y?: number; boy?: number; tr: any; cr: any; w?: number; renk?: string}) {
  const y = p.y ?? -400;
  return (
    <Node>
      <Txt ref={p.tr} text={p.txt} y={y} fontFamily={SERIF} fontWeight={700} fontSize={p.boy ?? 86} fill={p.renk ?? R.murekkep} opacity={0} />
      <Line ref={p.cr} points={[[-(p.w ?? 300), y + 62], [(p.w ?? 300), y + 62]]} stroke={R.kirmizi} lineWidth={8}
            lineCap={'round'} end={0} />
    </Node>
  );
}

// ---------------------------------------------------------------- 0: kanca
function* s0(c: Node, z: Z) {
  const tahta = createRef<Rect>(), ogr = createRef<Node>(), coc = createRef<Node>(), y = createRef<Node>();
  const bal = createRef<Node>(), evet = createRef<Txt>(), kart = createRef<Node>(), seri = createRef<Txt>();
  const bol = createRef<Txt>(), ad = createRef<Txt>(), alt = createRef<Txt>(), cz = createRef<Line>();
  const sahne = createRef<Node>();
  c.add(
    <Node ref={sahne}>
      <Tahta refr={tahta} w={620} h={330} x={-390} y={-250}>
        <Line points={[[-60, 20], [-20, -60], [20, 20], [70, -40]]} stroke={'#E8E4D8'} lineWidth={6} lineCap={'round'} end={0} />
      </Tahta>
      <Kisi refr={ogr} x={-560} y={360} s={1.25} kollar={'ileri'} renk={R.mavi} />
      <Kisi refr={coc} x={330} y={360} s={1.0} renk={R.cocuk} yildiz yildizRef={y} />
      <Balon refr={bal} txt={'“Sen bu sınıfın\nyıldızısın!”'} x={-120} y={-300} w={560} h={190} boy={52} />
      <Txt ref={evet} text={'EVET?'} x={650} y={-150} fontFamily={SANS} fontWeight={800} fontSize={120} fill={R.kirmizi} scale={0} rotation={-8} />
    </Node>,
  );
  c.add(
    <Node ref={kart} opacity={0}>
      <Txt ref={seri} text={'PSİKOLOJİNİN EN ÜNLÜ DENEYLERİ'} y={-260} fontFamily={SANS} fontWeight={800} fontSize={60} fill={R.kirmizi} letterSpacing={4} />
      <Line ref={cz} points={[[-460, -200], [460, -200]]} stroke={R.murekkep} lineWidth={5} end={0} />
      <Txt ref={bol} text={'Bölüm 7'} y={-110} fontFamily={SERIF} fontStyle={'italic'} fontSize={76} fill={R.gri} />
      <Txt ref={ad} text={'Pygmalion Etkisi'} y={40} fontFamily={SERIF} fontWeight={700} fontSize={150} fill={R.murekkep} />
      <Txt ref={alt} text={'…ve sonunda bir sürpriz'} y={190} fontFamily={SERIF} fontStyle={'italic'} fontSize={56} fill={R.gri} />
    </Node>,
  );
  ogr().opacity(0); coc().opacity(0); tahta().opacity(0);
  yield* all(belir(tahta(), 0.4), delay(0.1, belir(ogr(), 0.4)), delay(0.2, belir(coc(), 0.4)),
    delay(0.4, (tahta().children()[0] as Line).end(1, 0.8)));
  yield* delay(0.3, bal().scale(1, 0.45, easeOutBack));
  yield* y().scale(1, 0.5, easeOutBack);
  yield* y().rotation(360, 1.2, easeInOutCubic);
  yield* until(z.ts[1]);
  yield* all(evet().scale(1, 0.4, easeOutBack), coc().scale(1.12, 0.4, easeOutBack));
  yield* until(z.ts[2]);
  yield* all(sahne().opacity(0, 0.4), kart().opacity(1, 0.5));
  yield* all(cz().end(1, 0.6, easeInOutCubic), ad().scale(1.04, 1.2));
}

// ---------------------------------------------------------------- 1: 1964 Kaliforniya
function* s1(c: Node, z: Z) {
  const bt = createRef<Txt>(), bc = createRef<Line>(), okul = createRef<Node>(), r1 = createRef<Node>(), r2 = createRef<Node>();
  const e1 = createRef<Node>(), e2 = createRef<Node>(), gunes = createRef<Circle>();
  c.add(<Baslik txt={'1964 · Kaliforniya'} tr={bt} cr={bc} w={330} />);
  c.add(
    <Node ref={okul} x={-450} y={330} opacity={0}>
      <Circle ref={gunes} size={150} x={-330} y={-620} fill={R.altin} opacity={0.9} />
      <Rect width={640} height={420} y={-210} fill={'#DEAA8C'} stroke={R.murekkep} lineWidth={8} />
      <Line points={[[-360, -410], [0, -590], [360, -410]]} closed fill={'#AA5A46'} stroke={R.murekkep} lineWidth={8} />
      {[-250, -100, 100, 250].map(x => <Rect x={x} y={-300} width={80} height={100} fill={'#C8E1F0'} stroke={R.murekkep} lineWidth={5} />)}
      <Rect y={-80} width={100} height={160} fill={'#78503C'} stroke={R.murekkep} lineWidth={5} />
      <Txt text={'OKUL'} y={-480} fontFamily={SANS} fontWeight={800} fontSize={40} fill={'#fff'} />
    </Node>,
  );
  c.add(<Node ref={r1}><Kisi x={300} y={360} s={1.15} renk={R.mavi} /></Node>);
  c.add(<Node ref={r2}><Kisi x={690} y={360} s={1.15} renk={R.pembe} /></Node>);
  c.add(<Node ref={e1} opacity={0}><Yazi txt={'Robert Rosenthal'} x={300} y={-210} boy={46} /><Yazi txt={'Harvard psikoloğu'} x={300} y={-160} boy={36} italik renk={R.gri} kalin={400} /></Node>);
  c.add(<Node ref={e2} opacity={0}><Yazi txt={'Lenore Jacobson'} x={690} y={-300} boy={46} /><Yazi txt={'okul müdürü'} x={690} y={-250} boy={36} italik renk={R.gri} kalin={400} /></Node>);
  r1().opacity(0); r2().opacity(0);
  yield* baslikGel(bt(), bc());
  yield* all(belir(okul(), 0.7, 60), gunes().y(-660, 2, easeOutCubic));
  yield* until(z.ts[1]);
  yield* sequence(0.25, all(belir(r1(), 0.5), belir(e1(), 0.5, 20)), all(belir(r2(), 0.5), belir(e2(), 0.5, 20)));
}

// ---------------------------------------------------------------- 2: fareler
function Fare(p: {refr: any; x: number; y: number; renk?: string}) {
  const r = p.renk ?? R.gri;
  return (
    <Node ref={p.refr} x={p.x} y={p.y} scale={0.75}>
      <Line points={[[-70, 0], [-130, -10], [-170, 20]]} stroke={R.murekkep} lineWidth={5} lineCap={'round'} />
      <Circle size={[150, 85]} fill={r} stroke={R.murekkep} lineWidth={5} />
      <Circle size={50} x={65} y={-40} fill={r} stroke={R.murekkep} lineWidth={5} />
      <Circle size={14} x={95} y={-5} fill={R.murekkep} />
    </Node>
  );
}
function Labirent(p: {x: number; refr?: any}) {
  return (
    <Node ref={p.refr} x={p.x} y={30}>
      <Rect width={700} height={480} fill={R.kagit2} stroke={R.murekkep} lineWidth={9} radius={8} />
      {[[-233, -240, 70], [-117, -70, 240], [0, -240, 90], [117, -90, 240], [233, -240, 50]].map(([x, a, b]) =>
        <Line points={[[x, a], [x, b]]} stroke={R.murekkep} lineWidth={9} lineCap={'round'} />)}
      <Txt text={'ÇIKIŞ'} x={310} y={-270} fontFamily={SANS} fontWeight={800} fontSize={28} fill={R.yesil} />
    </Node>
  );
}
function* s2(c: Node, z: Z) {
  const bt = createRef<Txt>(), bc = createRef<Line>(), l1 = createRef<Node>(), l2 = createRef<Node>();
  const f1 = createRef<Node>(), f2 = createRef<Node>(), et1 = createRef<Node>(), et2 = createRef<Node>();
  const ayni = createRef<Txt>(), grup = createRef<Node>(), soru = createRef<Node>(), cocuklar = createRefArray<Node>();
  c.add(<Node ref={grup}>
    <Baslik txt={'Önce… farelerle!'} tr={bt} cr={bc} w={300} />
    <Labirent refr={l1} x={-440} />
    <Labirent refr={l2} x={440} />
    <Fare refr={f1} x={-720} y={200} />
    <Fare refr={f2} x={160} y={200} />
    <Node ref={et1} y={330} x={-440} scale={0}><Rect width={300} height={70} radius={20} fill={R.altin} stroke={R.murekkep} lineWidth={4} /><Txt text={'“DÂHİ”'} fontFamily={SANS} fontWeight={800} fontSize={40} fill={'#fff'} /></Node>
    <Node ref={et2} y={330} x={440} scale={0}><Rect width={300} height={70} radius={20} fill={R.gri} stroke={R.murekkep} lineWidth={4} /><Txt text={'“SIRADAN”'} fontFamily={SANS} fontWeight={800} fontSize={40} fill={'#fff'} /></Node>
    <Txt ref={ayni} text={'fareler aslında aynıydı'} y={-290} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={48} fill={R.kirmizi} opacity={0} />
  </Node>);
  c.add(<Node ref={soru} opacity={0}>
    <Yazi txt={'Peki aynısı'} y={-260} boy={110} />
    <Yazi txt={'çocuklarda da olur muydu?'} y={-120} boy={100} renk={R.kirmizi} />
    {[0, 1, 2, 3, 4].map(i => <Node ref={cocuklar}><Kisi x={-450 + i * 225} y={380} s={0.85} renk={R.cocuk} /></Node>)}
  </Node>);
  l1().opacity(0); l2().opacity(0); f1().opacity(0); f2().opacity(0);
  yield* baslikGel(bt(), bc());
  yield* all(belir(l1(), 0.5), delay(0.15, belir(l2(), 0.5)), delay(0.4, all(f1().opacity(1, 0.3), f2().opacity(1, 0.3))));
  yield* all(et1().scale(1, 0.4, easeOutBack), delay(0.2, et2().scale(1, 0.4, easeOutBack)));
  yield* until(z.ts[1] - 0.5);
  yield* ayni().opacity(1, 0.4);
  // dâhi fare hızla çıkışa, sıradan fare ağır
  yield* all(
    chain(f1().position([-560, 200], 0.6), f1().position([-560, -150], 0.7), f1().position([-330, -150], 0.6),
          f1().position([-330, 200], 0.7), f1().position([-150, 200], 0.6), f1().position([-150, -190], 0.8)),
    chain(f2().position([260, 200], 1.5), f2().position([260, -40], 2.2)),
  );
  yield* until(z.ts[2]);
  yield* all(grup().opacity(0, 0.4), soru().opacity(1, 0.5));
  yield* sequence(0.12, ...cocuklar.map(k => k.y(-30, 0.25, easeOutCubic).to(0, 0.25)));
}

// ---------------------------------------------------------------- 3: Harvard testi
function* s3(c: Node, z: Z) {
  const kart = createRef<Rect>(), dm = createRef<Rect>(), not = createRef<Txt>(), satir = createRefArray<Line>();
  const kutu = createRefArray<Circle>(), isim = createRef<Txt>();
  c.add(<Kart refr={kart} w={900} h={720} y={-20} op={0}>
    <Txt text={'HARVARD'} y={-290} fontFamily={SANS} fontWeight={800} fontSize={50} fill={R.kirmizi} letterSpacing={8} />
    <Txt ref={isim} text={''} y={-195} fontFamily={SERIF} fontWeight={700} fontSize={66} fill={R.murekkep} textAlign={'center'} />
    <Line points={[[-390, -110], [390, -110]]} stroke={R.murekkep} lineWidth={3} />
    {[0, 1, 2, 3, 4].map(i => <Node y={-40 + i * 66}>
      <Circle ref={kutu} x={-350} size={34} stroke={R.murekkep} lineWidth={4} />
      <Line ref={satir} points={[[-300, 0], [-300 + [560, 480, 620, 520, 440][i], 0]]} stroke={R.acik} lineWidth={14} lineCap={'round'} end={0} />
    </Node>)}
  </Kart>);
  c.add(<Damga refr={dm} txt={'SIRADAN ZEKÂ TESTİ'} y={60} boy={72} rot={-10} />);
  c.add(<Txt ref={not} text={'isim tamamen uydurma!'} x={590} y={330} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={50} fill={R.kirmizi} opacity={0} rotation={-4} />);
  yield* pat(kart(), 0.5);
  yield* yaz(isim(), 'Kazanılmış Gelişim\nTesti', 1.0);
  yield* sequence(0.12, ...satir.map((s, i) => all(s.end(1, 0.4), kutu[i].fill(i % 2 ? R.acik : R.kagit2, 0.2))));
  yield* until(z.ts[1]);
  yield* pat(dm(), 0.45);
  yield* kart().rotation(-2, 0.3);
  yield* delay(0.8, belir(not(), 0.4, 20));
}

// ---------------------------------------------------------------- 4: gizli liste
function* s4(c: Node, z: Z) {
  const bt = createRef<Txt>(), bc = createRef<Line>(), m = createRef<Node>(), o = createRef<Node>(), kagit = createRef<Rect>();
  const liste = createRef<Rect>(), adlar = createRefArray<Node>(), perde = createRef<Rect>(), cicekler = createRefArray<Node>();
  const soz = createRef<Txt>();
  c.add(<Baslik txt={'Gizli liste'} tr={bt} cr={bc} w={230} />);
  c.add(<Node ref={m}><Kisi x={-640} y={380} s={1.25} kollar={'ileri'} renk={R.pembe} /></Node>);
  c.add(<Node ref={o}><Kisi x={-200} y={380} s={1.25} renk={R.mavi} /></Node>);
  c.add(<Rect ref={kagit} x={-470} y={-30} width={90} height={110} fill={'#fff'} stroke={R.murekkep} lineWidth={4} rotation={-8} />);
  c.add(<Kart refr={liste} w={760} h={640} x={470} y={-10} op={0}>
    <Txt text={'ZEKÂ PATLAMASI YAŞAYACAK:'} y={-250} fontFamily={SANS} fontWeight={800} fontSize={36} fill={R.kirmizi} />
    <Line points={[[-330, -205], [330, -205]]} stroke={R.murekkep} lineWidth={3} />
    {['Ayşe K.', 'Mehmet T.', 'Elif S.', 'Can D.', 'Zeynep A.'].map((a, i) => (
      <Node ref={adlar} y={-130 + i * 88} opacity={0}>
        <Line x={-270} points={[[0, -24], [7, -7], [25, -7], [11, 4], [16, 22], [0, 11], [-16, 22], [-11, 4], [-25, -7], [-7, -7]]} closed fill={R.altin} stroke={R.murekkep} lineWidth={3} />
        <Txt text={a} x={-220} offsetX={-1} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={52} fill={R.murekkep} />
      </Node>))}
  </Kart>);
  c.add(<Rect ref={perde} width={2200} height={1300} fill={R.kagit} opacity={0} />);
  c.add(<Txt ref={soz} text={'“Onlar geç açan çiçekler!”'} y={-330} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={90} fill={R.murekkep} opacity={0} />);
  c.add(<Node>{[0, 1, 2, 3, 4].map(i => <Cicek refr={cicekler} x={-560 + i * 280} y={380} s={1.45} />)}</Node>);
  m().opacity(0); o().opacity(0); kagit().opacity(0);
  yield* baslikGel(bt(), bc());
  yield* all(belir(m(), 0.5), delay(0.15, belir(o(), 0.5)), delay(0.4, kagit().opacity(1, 0.3)));
  yield* kagit().position([-330, -60], 0.7, easeInOutCubic);
  yield* until(z.ts[1]);
  yield* pat(liste(), 0.45);
  yield* sequence(0.18, ...adlar.map(a => belir(a, 0.35, 15)));
  yield* until(z.ts[2]);
  yield* all(perde().opacity(0.94, 0.4), belir(soz(), 0.5, 30));
  yield* sequence(0.08, ...cicekler.map(cc => cicekAc(cc, 0.75)));
}

// ---------------------------------------------------------------- 5: rastgele
function* s5(c: Node, z: Z) {
  const sir = createRef<Txt>(), a1 = createRef<Node>(), torba = createRef<Node>(), bilet = createRefArray<Node>();
  const a2 = createRef<Node>(), cocuk = createRefArray<Node>(), yz = createRef<Txt>(), yildiz = createRefArray<Node>();
  c.add(<Txt ref={sir} text={'Ama işin sırrı…'} y={-60} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={140} fill={R.murekkep} opacity={0} />);
  c.add(<Node ref={a1} opacity={0}>
    <Yazi txt={'İsimler tamamen RASTGELE'} y={-400} boy={86} renk={R.kirmizi} />
    <Node ref={torba} x={-300} y={60}>
      <Circle size={[460, 500]} fill={'#C8AA78'} stroke={R.murekkep} lineWidth={8} />
      <Rect y={-260} width={170} height={70} fill={'#C8AA78'} stroke={R.murekkep} lineWidth={6} radius={10} />
      <Txt text={'KURA'} fontFamily={SANS} fontWeight={800} fontSize={74} fill={'#fff'} />
    </Node>
    {[[260, -150], [420, 20], [300, 190], [560, -120]].map(([x, y]) => (
      <Node ref={bilet} x={-300} y={-200} opacity={0}>
        <Rect width={170} height={74} radius={10} fill={'#fff'} stroke={R.murekkep} lineWidth={4} />
        <Txt text={'?'} fontFamily={SANS} fontWeight={800} fontSize={46} fill={R.kirmizi} />
      </Node>))}
  </Node>);
  c.add(<Node ref={a2} opacity={0}>
    <Txt ref={yz} text={'Çocukların %20’si · sadece kurayla'} y={-430} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={R.murekkep} />
    {Array.from({length: 20}, (_, i) => {
      const r = Math.floor(i / 10), k = i % 10;
      return <Node ref={cocuk} x={-760 + k * 168} y={-60 + r * 330} scale={0.55}>
        <Kisi renk={R.cocuk} />
        <Node ref={yildiz} y={-400} scale={0}><Yildiz r={44} /></Node>
      </Node>;
    })}
  </Node>);
  yield* belir(sir(), 0.5);
  yield* until(z.ts[1]);
  yield* all(sir().opacity(0, 0.3), a1().opacity(1, 0.4));
  yield* torba().rotation(-6, 0.15).to(6, 0.15).to(-4, 0.15).to(0, 0.15);
  const hedef = [[260, -150], [420, 20], [300, 190], [560, -120]];
  yield* sequence(0.18, ...bilet.map((b, i) => all(b.opacity(1, 0.1), b.position(hedef[i] as any, 0.6, easeOutBack), b.rotation([-8, 6, -4, 10][i], 0.6))));
  yield* until(z.ts[2]);
  yield* all(a1().opacity(0, 0.3), a2().opacity(1, 0.4));
  const secili = [2, 7, 11, 16];
  yield* sequence(0.25, ...secili.map(i => all(yildiz[i].scale(1, 0.4, easeOutBack), cocuk[i].scale(0.62, 0.4, easeOutBack))));
}

// ---------------------------------------------------------------- 6: sekiz ay
function* s6(c: Node, z: Z) {
  const t = createRef<Rect>(), yazi = createRef<Txt>(), og = createRef<Node>(), kk = createRefArray<Node>(), not = createRef<Rect>();
  const g1 = createRef<Node>(), takvim = createRef<Node>(), sayi = createRef<Txt>(), zm = createRef<Txt>();
  c.add(<Node ref={g1}>
    <Tahta refr={t} w={900} h={330} y={-300}><Txt ref={yazi} text={''} fontFamily={SERIF} fontSize={96} fill={'#EEE'} /></Tahta>
    <Node ref={og}><Kisi x={-580} y={330} s={1.15} kollar={'ileri'} renk={R.mavi} /></Node>
    {[0, 1, 2, 3, 4].map(i => <Node ref={kk}><Kisi x={-250 + i * 230} y={380} s={0.82} renk={R.cocuk} /></Node>)}
    <Kart refr={not} w={640} h={110} x={600} y={-60} renk={'#FDEEE8'} kenar={R.kirmizi} kw={5} op={0}>
      <Txt text={'Çocuklara: hiçbir şey'} fontFamily={SERIF} fontWeight={700} fontSize={48} fill={R.kirmizi} />
    </Kart>
  </Node>);
  c.add(<Node ref={takvim} opacity={0}>
    <Txt ref={zm} text={'Zaman geçti…'} y={-420} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={86} fill={R.murekkep} />
    <Kart w={600} h={620} y={20}>
      <Rect y={-250} width={600} height={120} fill={R.kirmizi} radius={[22, 22, 0, 0]} />
      <Txt text={'TAKVİM'} y={-250} fontFamily={SANS} fontWeight={800} fontSize={44} fill={'#fff'} />
      <Txt ref={sayi} text={'0'} y={20} fontFamily={SANS} fontWeight={800} fontSize={280} fill={R.kirmizi} />
      <Txt text={'AY'} y={200} fontFamily={SANS} fontWeight={800} fontSize={90} fill={R.murekkep} />
    </Kart>
  </Node>);
  yield* all(belir(t(), 0.4), belir(og(), 0.5), ...kk.map((k, i) => delay(0.08 * i, belir(k, 0.4))));
  yield* yaz(yazi(), '2 + 3 = 5', 1.0);
  yield* until(z.ts[1]);
  yield* pat(not(), 0.4);
  yield* until(z.ts[2]);
  yield* all(g1().opacity(0, 0.3), takvim().opacity(1, 0.4));
  yield* say(sayi(), 8, 0.6);
}

// ---------------------------------------------------------------- 7: aynı test
function* s7(c: Node, z: Z) {
  const bt = createRef<Txt>(), bc = createRef<Line>(), kagitlar = createRefArray<Node>(), g = createRef<Node>();
  const son = createRef<Txt>(), son2 = createRef<Txt>();
  c.add(<Node ref={g}>
    <Baslik txt={'Aynı test, tekrar'} tr={bt} cr={bc} w={320} />
    {[0, 1, 2, 3].map(i => <Node ref={kagitlar} x={-600 + i * 400} y={40} opacity={0}>
      <Kart w={280} h={380}>{[0, 1, 2, 3].map(j => <Line points={[[-100, -100 + j * 70], [100, -100 + j * 70]]} stroke={R.acik} lineWidth={12} lineCap={'round'} />)}</Kart>
      <Line points={[[70, 210], [150, 90]]} stroke={R.murekkep} lineWidth={12} lineCap={'round'} />
    </Node>)}
  </Node>);
  c.add(<Txt ref={son} text={'Ve sonuçlar…'} y={-80} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={140} fill={R.murekkep} opacity={0} />);
  c.add(<Txt ref={son2} text={'inanılmazdı'} y={110} fontFamily={SERIF} fontWeight={700} fontSize={120} fill={R.kirmizi} opacity={0} />);
  yield* baslikGel(bt(), bc());
  yield* sequence(0.15, ...kagitlar.map(k => belir(k, 0.4)));
  yield* until(z.ts[1]);
  yield* all(g().opacity(0, 0.3), belir(son(), 0.5));
  yield* pat(son2(), 0.5);
}

// ---------------------------------------------------------------- 8: grafik
function* s8(c: Node, z: Z) {
  const bt = createRef<Txt>(), bc = createRef<Line>(), g = createRef<Node>();
  const b1 = createRef<Rect>(), b2 = createRef<Rect>(), n1 = createRef<Txt>(), n2 = createRef<Txt>(), e2 = createRef<Txt>();
  const c2 = createRef<Node>(), v1 = createRef<Txt>(), v2 = createRef<Txt>(), ok = createRef<Line>();
  const TAB = 330;
  c.add(<Node ref={g}>
    <Baslik txt={'8 ayda zekâ puanı artışı · 1. sınıf'} tr={bt} cr={bc} w={560} boy={70} />
    <Line points={[[-700, TAB], [700, TAB]]} stroke={R.murekkep} lineWidth={6} />
    <Rect ref={b1} x={-260} y={TAB} offsetY={1} width={280} height={0} fill={R.altin} stroke={R.murekkep} lineWidth={6} />
    <Txt ref={n1} x={-260} y={TAB - 60} fontFamily={SANS} fontWeight={800} fontSize={96} fill={R.kirmizi} text={''} />
    <Txt text={'“Seçilmiş”'} x={-260} y={TAB + 55} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={R.murekkep} />
    <Rect ref={b2} x={260} y={TAB} offsetY={1} width={280} height={0} fill={R.gri} stroke={R.murekkep} lineWidth={6} />
    <Txt ref={n2} x={260} y={TAB - 60} fontFamily={SANS} fontWeight={800} fontSize={96} fill={R.murekkep} text={''} />
    <Txt ref={e2} text={'Diğerleri'} x={260} y={TAB + 55} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={R.murekkep} opacity={0} />
  </Node>);
  c.add(<Node ref={c2} opacity={0}>
    <Yazi txt={'Bir çocuk…'} y={-400} boy={86} italik />
    <Kart w={560} h={520} x={-430} y={20} kenar={R.gri}>
      <Txt text={'önce'} y={-190} fontFamily={SERIF} fontStyle={'italic'} fontSize={52} fill={R.gri} />
      <Txt ref={v1} text={'61'} y={10} fontFamily={SANS} fontWeight={800} fontSize={220} fill={R.gri} />
      <Txt text={'zekâ puanı'} y={190} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={R.murekkep} />
    </Kart>
    <Kart w={560} h={520} x={430} y={20} kenar={R.yesil}>
      <Txt text={'sonra'} y={-190} fontFamily={SERIF} fontStyle={'italic'} fontSize={52} fill={R.gri} />
      <Txt ref={v2} text={'61'} y={10} fontFamily={SANS} fontWeight={800} fontSize={220} fill={R.yesil} />
      <Txt text={'zekâ puanı'} y={190} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={R.murekkep} />
    </Kart>
    <Line ref={ok} points={[[-110, 20], [110, 20]]} stroke={R.kirmizi} lineWidth={16} endArrow arrowSize={34} end={0} />
  </Node>);
  yield* baslikGel(bt(), bc());
  yield* all(b1().height(27.4 * 18, 1.4, easeOutCubic), say(n1(), 27, 1.4, '+'), n1().y(TAB - 27.4 * 18 - 60, 1.4, easeOutCubic));
  yield* until(z.ts[1]);
  yield* all(e2().opacity(1, 0.3), b2().height(12 * 18, 1.0, easeOutCubic), say(n2(), 12, 1.0, '+'), n2().y(TAB - 12 * 18 - 60, 1.0, easeOutCubic));
  yield* until(z.ts[2]);
  yield* all(g().opacity(0, 0.3), c2().opacity(1, 0.4));
  yield* ok().end(1, 0.5, easeInOutCubic);
  const o = {};
  const bas = useTime();
  while (useTime() - bas < 1.6) {
    const k = easeOutCubic(Math.min(1, (useTime() - bas) / 1.6));
    v2().text(String(Math.round(61 + 45 * k)));
    yield;
  }
  v2().text('106');
  yield* v2().scale(1.15, 0.2).to(1, 0.25);
}

// ---------------------------------------------------------------- 9: nasıl
function* s9(c: Node, z: Z) {
  const s1 = createRef<Txt>(), s2 = createRef<Txt>(), g = createRef<Node>(), og = createRef<Node>(), co = createRef<Node>();
  const kartlar = createRefArray<Rect>(), cicek = createRefArray<Node>(), ust = createRef<Txt>(), yz = createRef<Node>();
  c.add(<Node>
    <Txt ref={s1} text={'Peki nasıl oldu bu?'} y={-80} fontFamily={SERIF} fontWeight={700} fontSize={120} fill={R.murekkep} opacity={0} />
    <Txt ref={s2} text={'?'} y={120} fontFamily={SERIF} fontWeight={700} fontSize={200} fill={R.kirmizi} scale={0} />
  </Node>);
  c.add(<Node ref={g} opacity={0}>
    <Node ref={og}><Kisi x={-620} y={380} s={1.25} kollar={'ileri'} renk={R.mavi} /></Node>
    <Node ref={co}><Kisi x={-240} y={380} s={0.9} renk={R.secili} yildiz yildizRef={yz} /></Node>
    <Txt ref={ust} text={'farkında olmadan…'} x={430} y={-440} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={56} fill={R.gri} />
    {['daha çok gülümsedi', 'daha çok soru sordu', 'cevap için daha uzun bekledi'].map((t, i) => (
      <Kart refr={kartlar} w={840} h={100} x={430} y={-310 + i * 125} renk={'#ECF5EE'} kenar={R.yesil} kw={5} op={0}>
        <Txt text={'✓  ' + t} x={-390} offsetX={-1} fontFamily={SERIF} fontWeight={700} fontSize={48} fill={R.murekkep} />
      </Kart>))}
    <Line points={[[60, 380], [840, 380]]} stroke={R.murekkep} lineWidth={5} />
    {[0, 1, 2].map(i => <Cicek refr={cicek} x={180 + i * 280} y={380} s={0.8 + i * 0.2} />)}
  </Node>);
  yield* belir(s1(), 0.5);
  yield* s2().scale(1, 0.4, easeOutBack);
  yield* until(z.ts[1]);
  yield* all(s1().opacity(0, 0.3), s2().opacity(0, 0.3), g().opacity(1, 0.4));
  yield* yz().scale(1, 0.4, easeOutBack);
  const kelime = [z.ts[1] + 1.5, z.ts[1] + 3.0, z.ts[1] + 4.3];
  for (let i = 0; i < 3; i++) {
    yield* until(kelime[i]);
    yield* belir(kartlar[i], 0.4, 20);
  }
  yield* until(z.ts[2]);
  yield* sequence(0.3, ...cicek.map(cc => cicekAc(cc, 1.2)));
}

// ---------------------------------------------------------------- 10: Pygmalion etkisi
function* s10(c: Node, z: Z) {
  const t = createRef<Txt>(), cz = createRef<Line>(), soz = createRef<Txt>(), kitaplar = createRefArray<Rect>(), yan = createRef<Txt>();
  c.add(<Node>
    <Txt ref={t} text={'PYGMALION ETKİSİ'} y={-350} fontFamily={SANS} fontWeight={800} fontSize={110} fill={R.kirmizi} letterSpacing={6} opacity={0} />
    <Line ref={cz} points={[[-500, -270], [500, -270]]} stroke={R.murekkep} lineWidth={6} end={0} />
    <Txt ref={soz} text={''} y={-150} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={66} fill={R.murekkep} />
    {[0, 1, 2, 3, 4].map(i => <Rect ref={kitaplar} x={-400 + i * 200} y={350} offsetY={1} width={160} height={0}
       fill={[R.kirmizi, R.yesil, R.altin, R.mavi, R.pembe][i]} stroke={R.murekkep} lineWidth={5} radius={10}>
       <Txt text={'1968'} fontFamily={SANS} fontWeight={800} fontSize={34} fill={'#fff'} y={-160} />
     </Rect>)}
    <Txt ref={yan} text={'dünyanın her yerinde\nokutuldu'} x={760} y={160} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={46} fill={R.gri} textAlign={'center'} opacity={0} />
  </Node>);
  yield* pat(t(), 0.5);
  yield* cz().end(1, 0.5, easeInOutCubic);
  yield* yaz(soz(), '“Birinden ne beklersen, onu alırsın.”', 1.4);
  yield* until(z.ts[1]);
  yield* sequence(0.12, ...kitaplar.map((k, i) => k.height(320 - (i % 2) * 30, 0.5, easeOutBack)));
  yield* belir(yan(), 0.4, 20);
}

// ---------------------------------------------------------------- 11: Thorndike
function* s11(c: Node, z: Z) {
  const a = createRef<Txt>(), a2 = createRef<Txt>(), g = createRef<Node>(), th = createRef<Node>(), buyutec = createRef<Node>();
  const tablo = createRef<Rect>(), satirlar = createRefArray<Node>(), vurgu = createRefArray<Rect>(), dm = createRef<Rect>();
  c.add(<Node>
    <Txt ref={a} text={'Ama işin aslı…'} y={-120} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={120} fill={R.murekkep} opacity={0} />
    <Txt ref={a2} text={'bu kadar parlak değilmiş'} y={40} fontFamily={SERIF} fontWeight={700} fontSize={90} fill={R.kirmizi} opacity={0} />
  </Node>);
  const veri: [string, string, boolean][] = [['Öğrenci 1', '102', false], ['Öğrenci 2', '0', true], ['Öğrenci 3', '98', false], ['Öğrenci 4', '210', true], ['Sınıf ort.', '31', true]];
  c.add(<Node ref={g} opacity={0}>
    <Node ref={th}><Kisi x={-600} y={380} s={1.3} renk={R.kahve} /><Yazi txt={'Robert Thorndike'} x={-600} y={-200} boy={44} /></Node>
    <Node ref={buyutec} x={-480} y={-30} rotation={-15}>
      <Circle size={150} stroke={R.murekkep} lineWidth={12} fill={'rgba(200,225,240,0.35)'} />
      <Line points={[[-55, 55], [-120, 125]]} stroke={R.murekkep} lineWidth={20} lineCap={'round'} />
    </Node>
    <Kart refr={tablo} w={1040} h={660} x={280} y={-30} op={0}>
      <Txt text={'TEST PUANLARI'} y={-280} fontFamily={SANS} fontWeight={800} fontSize={40} fill={R.gri} letterSpacing={6} />
      <Line points={[[-470, -235], [470, -235]]} stroke={R.murekkep} lineWidth={3} />
      {veri.map(([ad, v, kotu], i) => (
        <Node ref={satirlar} y={-165 + i * 82} opacity={0}>
          <Rect ref={vurgu} width={0} height={68} fill={'#FFE1D7'} x={-450} offsetX={-1} />
          <Txt text={ad} x={-420} offsetX={-1} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={48} fill={R.murekkep} />
          <Txt text={v} x={420} offsetX={1} fontFamily={SANS} fontWeight={800} fontSize={52} fill={kotu ? R.kirmizi : R.murekkep} />
        </Node>))}
    </Kart>
  </Node>);
  c.add(<Damga refr={dm} txt={'ÖLÇÜM BOZUK'} x={300} y={300} boy={82} rot={-9} />);
  yield* belir(a(), 0.5);
  yield* delay(0.4, belir(a2(), 0.5, 20));
  yield* until(z.ts[1]);
  yield* all(a().opacity(0, 0.3), a2().opacity(0, 0.3), g().opacity(1, 0.4));
  yield* buyutec().position([-380, -60], 0.6).to([-480, -20], 0.6).to([-400, -40], 0.6);
  yield* until(z.ts[2]);
  yield* pat(tablo(), 0.45);
  yield* sequence(0.15, ...satirlar.map(s => belir(s, 0.3, 10)));
  yield* sequence(0.3, ...veri.map(([, , k], i) => k ? vurgu[i].width(900, 0.4) : waitFor(0)));
  yield* until(z.ts[3]);
  yield* pat(dm(), 0.45);
}

// ---------------------------------------------------------------- 12: tekrarlar
function* s12(c: Node, z: Z) {
  const bt = createRef<Txt>(), bc = createRef<Line>(), kagit = createRefArray<Node>(), k1 = createRef<Node>(), k2 = createRef<Node>();
  const b1 = createRef<Rect>(), b2 = createRef<Rect>(), kucuk = createRef<Txt>(), ilk = createRef<Rect>();
  const TAB = 330;
  c.add(<Baslik txt={'Yüzlerce tekrar deneyi'} tr={bt} cr={bc} w={420} />);
  c.add(<Node ref={k1}>{Array.from({length: 18}, (_, i) => {
    const r = Math.floor(i / 6), k = i % 6;
    return <Node ref={kagit} x={-680 + k * 272 + (r % 2) * 40} y={-180 + r * 220} scale={0}>
      <Kart w={190} h={190} kw={3}>{[0, 1, 2].map(j => <Line points={[[-60, -40 + j * 40], [60, -40 + j * 40]]} stroke={R.acik} lineWidth={9} lineCap={'round'} />)}</Kart>
    </Node>;
  })}</Node>);
  c.add(<Node ref={k2} opacity={0}>
    <Line points={[[-760, TAB], [20, TAB]]} stroke={R.murekkep} lineWidth={5} />
    <Rect ref={b1} x={-520} y={TAB} offsetY={1} width={220} height={27 * 18} fill={R.altin} stroke={R.murekkep} lineWidth={5} />
    <Txt text={'ilk deney'} x={-520} y={TAB + 50} fontFamily={SERIF} fontWeight={700} fontSize={46} fill={R.murekkep} />
    <Rect ref={b2} x={-160} y={TAB} offsetY={1} width={220} height={27 * 18} fill={R.yesil} stroke={R.murekkep} lineWidth={5} />
    <Txt text={'tekrarlar'} x={-160} y={TAB + 50} fontFamily={SERIF} fontWeight={700} fontSize={46} fill={R.murekkep} />
    <Txt ref={kucuk} text={'çok daha küçük'} x={-160} y={60} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={46} fill={R.kirmizi} opacity={0} />
    <Kart refr={ilk} w={640} h={560} x={500} y={30} renk={'#FDEEE8'} kenar={R.kirmizi} kw={5} op={0}>
      <Txt text={'En güçlü olduğu an:'} y={-180} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={46} fill={R.gri} />
      <Txt text={'İLK'} y={0} fontFamily={SANS} fontWeight={800} fontSize={160} fill={R.kirmizi} />
      <Txt text={'haftalar'} y={160} fontFamily={SERIF} fontWeight={700} fontSize={72} fill={R.murekkep} />
    </Kart>
  </Node>);
  yield* baslikGel(bt(), bc());
  yield* sequence(0.06, ...kagit.map(k => k.scale(1, 0.3, easeOutBack)));
  yield* until(z.ts[1]);
  yield* all(k1().opacity(0, 0.3), k2().opacity(1, 0.3));
  yield* b2().height(4 * 18, 1.0, easeInOutCubic);
  yield* kucuk().opacity(1, 0.3);
  yield* until(z.ts[2]);
  yield* pat(ilk(), 0.45);
}

// ---------------------------------------------------------------- 13: mucize değil
function* s13(c: Node, z: Z) {
  const a = createRef<Txt>(), b = createRef<Txt>(), k = createRefArray<Rect>();
  c.add(<Node>
    <Txt ref={a} text={'Beklenti mucize yaratmıyor…'} y={-210} fontFamily={SERIF} fontWeight={700} fontSize={90} fill={R.gri} opacity={0} />
    <Txt ref={b} text={'…ama gerçek.'} y={-20} fontFamily={SERIF} fontWeight={700} fontSize={130} fill={R.kirmizi} opacity={0} />
    {['küçük', 'sessiz', 'her gün'].map((t, i) => <Kart refr={k} w={380} h={140} x={-450 + i * 450} y={230} kenar={R.altin} kw={5} op={0}>
      <Txt text={t} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={64} fill={R.murekkep} />
    </Kart>)}
  </Node>);
  yield* belir(a(), 0.5);
  yield* until(z.ts[1]);
  yield* pat(b(), 0.45);
  yield* until(z.ts[2]);
  yield* sequence(0.35, ...k.map(x => pat(x, 0.4)));
}

// ---------------------------------------------------------------- 14: 3 ders
function* s14(c: Node, z: Z) {
  const a = createRef<Txt>(), b = createRef<Txt>(), d = createRef<Txt>(), y = createRefArray<Line>();
  c.add(<Node>
    <Txt ref={a} text={'Peki bu senin hayatında'} y={-230} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={R.murekkep} opacity={0} />
    <Txt ref={b} text={'ne işe yarar?'} y={-110} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={R.murekkep} opacity={0} />
    <Txt ref={d} text={'3 DERS'} y={90} fontFamily={SANS} fontWeight={800} fontSize={150} fill={R.kirmizi} scale={0} />
    {[0, 1, 2].map(i => <Yildiz refr={y} x={-260 + i * 260} y={260} r={36} s={0} />)}
  </Node>);
  yield* all(belir(a(), 0.4), delay(0.2, belir(b(), 0.4)));
  yield* until(z.ts[1]);
  yield* d().scale(1, 0.45, easeOutBack);
  yield* sequence(0.12, ...y.map(s => s.scale(1, 0.35, easeOutBack)));
}

function DersBas(p: {n: number; txt: string; r1: any; r2: any}) {
  return <Node>
    <Node ref={p.r1} x={-640} y={-400} scale={0}>
      <Circle size={130} fill={R.kirmizi} />
      <Txt text={String(p.n)} fontFamily={SANS} fontWeight={800} fontSize={80} fill={'#fff'} />
    </Node>
    <Txt ref={p.r2} text={p.txt} x={-540} y={-400} offsetX={-1} fontFamily={SERIF} fontWeight={700} fontSize={86} fill={R.murekkep} opacity={0} />
  </Node>;
}

// ---------------------------------------------------------------- 15: ders 1
function* s15(c: Node, z: Z) {
  const n = createRef<Node>(), t = createRef<Txt>(), og = createRef<Node>(), dal = createRefArray<Circle>(), co = createRef<Node>(), bal = createRef<Node>();
  c.add(<DersBas n={1} txt={'Beklentin sızar'} r1={n} r2={t} />);
  c.add(<Node ref={og}><Kisi x={-560} y={380} s={1.3} renk={R.mavi} /></Node>);
  c.add(<Node>{[0, 1, 2].map(i => <Circle ref={dal} x={-470} y={-20} size={140} stroke={R.kirmizi} lineWidth={7} opacity={0}
                                     startAngle={-50} endAngle={50} />)}</Node>);
  c.add(<Node ref={co}><Kisi x={480} y={380} s={1.0} renk={R.cocuk} /></Node>);
  c.add(<Balon refr={bal} txt={'söylemesen bile\nsesinden ve yüzünden anlar'} x={250} y={-170} w={760} h={200} boy={46} kuyruk={'sag'} />);
  co().opacity(0); og().opacity(0);
  yield* all(n().scale(1, 0.4, easeOutBack), belir(t(), 0.4, 0), belir(og(), 0.5));
  // dalgalar sürekli yayılır
  const dalga = function* () {
    for (let tur = 0; tur < 5; tur++) {
      yield* sequence(0.35, ...dal.map(d => chain(all(d.opacity(0.9, 0.05), d.size(140, 0)), all(d.size(620, 1.4, linear), d.opacity(0, 1.4)))));
    }
  };
  yield* all(dalga(), chain(until(z.ts[1]), all(belir(co(), 0.4), bal().scale(1, 0.45, easeOutBack))));
}

// ---------------------------------------------------------------- 16: ders 2
function* s16(c: Node, z: Z) {
  const n = createRef<Node>(), t = createRef<Txt>(), cc = createRefArray<Node>(), yz = createRefArray<Node>(), bal = createRef<Node>(), yan = createRef<Txt>();
  c.add(<DersBas n={2} txt={'İnsanları yükselt'} r1={n} r2={t} />);
  c.add(<Node>{[0, 1, 2].map(i => <Node ref={cc} x={-400 + i * 490} y={400}>
    <Kisi s={0.95} renk={R.cocuk} />
    <Node ref={yz} y={-450} scale={0}><Yildiz r={42} /></Node>
  </Node>)}</Node>);
  c.add(<Balon refr={bal} txt={'“Sen yaparsın!”'} x={-430} y={-240} w={520} h={130} boy={60} />);
  c.add(<Txt ref={yan} text={'küçük bir inanç,\nbüyük bir adım'} x={480} y={-200} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={52} fill={R.gri} textAlign={'center'} opacity={0} />);
  yield* all(n().scale(1, 0.4, easeOutBack), belir(t(), 0.4, 0), ...cc.map((k, i) => delay(0.1 * i, belir(k, 0.4))));
  yield* until(z.ts[1]);
  yield* bal().scale(1, 0.45, easeOutBack);
  yield* sequence(0.25, ...cc.map((k, i) => all(k.y(370, 0.35, easeOutBack), yz[i].scale(1, 0.4, easeOutBack))));
  yield* belir(yan(), 0.5, 20);
}

// ---------------------------------------------------------------- 17: ders 3
function* s17(c: Node, z: Z) {
  const n = createRef<Node>(), t = createRef<Txt>(), kart = createRef<Rect>(), ben = createRef<Txt>(), yz = createRef<Line>();
  const kisi = createRef<Node>(), k1 = createRef<Txt>(), k2 = createRef<Txt>(), cizgi = createRefArray<Line>();
  c.add(<DersBas n={3} txt={'Kendi listeni kendin yaz'} r1={n} r2={t} />);
  c.add(<Kart refr={kart} w={680} h={560} x={-560} y={80} op={0}>
    <Txt text={'BENİM LİSTEM'} y={-210} fontFamily={SANS} fontWeight={800} fontSize={44} fill={R.kirmizi} />
    <Line points={[[-290, -165], [290, -165]]} stroke={R.murekkep} lineWidth={3} />
    <Yildiz refr={yz} x={-240} y={-90} r={26} s={0} />
    <Txt ref={ben} text={''} x={-190} y={-90} offsetX={-1} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={60} fill={R.murekkep} />
    {[0, 1, 2].map(j => <Line ref={cizgi} points={[[-260, 10 + j * 80], [260, 10 + j * 80]]} stroke={R.acik} lineWidth={9} lineCap={'round'} end={0} />)}
  </Kart>);
  c.add(<Node ref={kisi} opacity={0}><Kisi x={450} y={380} s={1.3} kollar={'yukari'} renk={R.secili} /></Node>);
  c.add(<Txt ref={k1} text={'Kimse seçmediyse…'} x={450} y={-260} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={54} fill={R.gri} opacity={0} />);
  c.add(<Txt ref={k2} text={'kendini seç!'} x={450} y={-180} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={R.kirmizi} scale={0} />);
  yield* all(n().scale(1, 0.4, easeOutBack), belir(t(), 0.4, 0));
  yield* pat(kart(), 0.4);
  yield* all(yz().scale(1, 0.3, easeOutBack), yaz(ben(), 'Ben', 0.5));
  yield* sequence(0.15, ...cizgi.map(l => l.end(1, 0.4)));
  yield* until(z.ts[1]);
  yield* all(belir(kisi(), 0.5), belir(k1(), 0.4, 20));
  yield* k2().scale(1, 0.45, easeOutBack);
}

// ---------------------------------------------------------------- 18: sıradaki bölüm
function* s18(c: Node, z: Z) {
  const ust = createRef<Txt>(), t = createRef<Txt>(), k1 = createRef<Node>(), k2 = createRef<Node>(), p1 = createRef<Rect>(), p2 = createRef<Rect>();
  const s1 = createRef<Txt>(), s2 = createRef<Txt>(), q = createRef<Txt>();
  c.add(<Txt ref={ust} text={'SIRADAKİ BÖLÜM'} y={-430} fontFamily={SANS} fontWeight={800} fontSize={44} fill={R.kirmizi} letterSpacing={6} opacity={0} />);
  c.add(<Txt ref={t} text={'Sıkıcı iş, 1 dolar…'} y={-320} fontFamily={SERIF} fontWeight={700} fontSize={88} fill={R.murekkep} opacity={0} />);
  c.add(<Node ref={k1} opacity={0}><Kisi x={-420} y={380} s={1.15} renk={'#C8E1CD'} /></Node>);
  c.add(<Node ref={k2} opacity={0}><Kisi x={420} y={380} s={1.15} renk={'#DCC8BE'} /></Node>);
  c.add(<Kart refr={p1} w={210} h={120} x={-210} y={-40} renk={'#ECF5EE'} kenar={R.yesil} kw={5} op={0}><Txt text={'$1'} fontFamily={SANS} fontWeight={800} fontSize={66} fill={R.yesil} /></Kart>);
  c.add(<Kart refr={p2} w={210} h={120} x={630} y={-40} renk={'#ECF5EE'} kenar={R.yesil} kw={5} op={0}><Txt text={'$20'} fontFamily={SANS} fontWeight={800} fontSize={66} fill={R.yesil} /></Kart>);
  c.add(<Txt ref={s1} text={'“Çok eğlenceliydi!”'} x={-420} y={-190} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={46} fill={R.yesil} opacity={0} />);
  c.add(<Txt ref={s2} text={'“Sıkıcıydı.”'} x={420} y={-190} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={46} fill={R.gri} opacity={0} />);
  c.add(<Txt ref={q} text={'?'} y={60} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={R.kirmizi} scale={0} />);
  yield* all(belir(ust(), 0.4, 0), delay(0.15, belir(t(), 0.5)));
  yield* all(belir(k1(), 0.5), delay(0.15, belir(k2(), 0.5)));
  yield* sequence(0.25, pat(p1(), 0.4), pat(p2(), 0.4));
  yield* delay(0.6, all(belir(s1(), 0.4, 15), delay(0.3, belir(s2(), 0.4, 15))));
  yield* until(z.ts[1]);
  yield* t().opacity(0, 0.2);
  t().text('Festinger · Bilişsel Çelişki');
  yield* all(t().opacity(1, 0.4), q().scale(1, 0.5, easeOutBack));
  yield* q().rotation(-10, 0.3).to(10, 0.3).to(0, 0.3);
}

const SAHNE_FN = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18];

export default makeScene2D(function* (view) {
  view.fill(R.kagit);
  // hafif kâğıt dokusu + köşe gölgesi
  view.add(<Rect width={1920} height={1080} fill={R.kagit} />);
  view.add(<Rect width={2400} height={1500} fill={null} stroke={'rgba(80,60,30,0.07)'} lineWidth={420} />);
  for (let i = 0; i < SAHNE_FN.length; i++) {
    const z = SAH[i];
    const c = createRef<Node>();
    view.add(<Node ref={c} opacity={0} />);
    yield* until(z.a);
    c().opacity(1);
    const son = z.b - 0.35;
    yield SAHNE_FN[i](c(), z);
    yield c().scale(1.035, Math.max(0.5, son - z.a), linear);
    yield* until(son);
    yield* c().opacity(0, 0.3);
    c().remove();
  }
});
