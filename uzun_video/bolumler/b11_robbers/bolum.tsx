// Bölüm 11 · Robbers Cave: Yaz Kampında Düşmanlık ve Barış (Sherif, 1954) — Motion Canvas sahneleri (BirAdım kiti: ./lib)
import {makeScene2D, Txt, Rect, Circle, Line, Node} from '@motion-canvas/2d';
import {all, chain, createRef, createRefArray, createSignal, easeOutBack, easeOutCubic, easeInOutCubic, easeOutElastic,
        easeInCubic, linear, sequence, waitFor, loop, Reference, SimpleSignal} from '@motion-canvas/core';
import {KAGIT, MUREKKEP, KIRMIZI, ALTIN, YESIL, GRI, ACIK, KREM, TEN, MAVI, SERIF, SANS, K, P, KEL, until, zemin, insan, Balon, balonAc,
        Kart, Damga, damgaVur, baslikKarti, altyazi, gecis, Yildiz} from './lib';

const BEYAZ = '#FFFFFF', MOR = '#6E78A0', TURUNCU = '#C8742D', KAHVE = '#8B6A4E', KOYU = '#3C3634', SU = '#6FA8DC';
const KARTAL = '#5B7DB8', YILAN = KIRMIZI;
const Baslik = (p: {y?: number, metin: string, renk?: string, boy?: number, ref?: any}) =>
  <Txt ref={p.ref} y={p.y ?? -400} fontFamily={SERIF} fontWeight={700} fontSize={p.boy ?? 84} fill={p.renk ?? MUREKKEP} text={p.metin} />;
const pop = (r: any, s = 0.45) => (typeof r === 'function' ? r() : r).scale(1, s, easeOutBack);
const salla = (r: any) => r.rotation(-4, 0.12).to(4, 0.12).to(0, 0.12);
function dersBas(n: number, metin: string) {
  return <Node>
    <Circle x={-780} y={-370} size={110} fill={KIRMIZI} />
    <Txt x={-780} y={-366} fontFamily={SERIF} fontWeight={700} fontSize={80} fill={BEYAZ} text={String(n)} />
    <Txt x={-700} y={-370} offsetX={-1} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={MUREKKEP} text={metin} />
  </Node>;
}

/** Bayrak: dalgalanan üçgen. y = direk dibi */
function bayrak(o: {x: number, y: number, c: string, s?: number, yon?: number}) {
  const n = createRef<Node>(), bez = createRef<Line>(), d = o.yon ?? 1, s = o.s ?? 1;
  const node = <Node ref={n} x={o.x} y={o.y} scale={s}>
    <Line points={[[0, 0], [0, -240]]} stroke={MUREKKEP} lineWidth={7} lineCap="round" />
    <Line ref={bez} points={[[0, -240], [d * 130, -205], [0, -170]]} closed fill={o.c} stroke={MUREKKEP} lineWidth={4} />
  </Node>;
  const dalga = (kez = 6) => loop(kez, () => bez().scale.x(0.82, 0.3).to(1, 0.3));
  return {node, n, bez, dalga};
}
/** Alev: titreyen üç dil */
function alev(o: {x: number, y: number, s?: number, ref: Reference<Node>}) {
  return <Node ref={o.ref} x={o.x} y={o.y} scale={0}>
    <Line points={[[-50, 0], [-30, -90], [0, -150], [30, -90], [50, 0]]} closed radius={30} fill={TURUNCU} />
    <Line points={[[-30, 0], [-15, -60], [0, -100], [15, -60], [30, 0]]} closed radius={20} fill={ALTIN} />
    <Circle y={-10} size={40} fill={'#FFE9A8'} />
  </Node>;
}
const titre = (r: Reference<Node>, kez = 8) => loop(kez, () => r().scale.y(r().scale.x() * 1.15, 0.15).to(r().scale.x() * 0.9, 0.15));

/** Kulübe */
const Kulube = (p: {x: number, y: number, ref?: any, c?: string, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 1}>
    <Rect y={-80} width={300} height={160} fill={'#C9A27A'} stroke={MUREKKEP} lineWidth={5} />
    <Line points={[[-180, -150], [0, -270], [180, -150]]} closed fill={p.c ?? KAHVE} stroke={MUREKKEP} lineWidth={5} />
    <Rect x={-70} y={-90} width={70} height={60} fill={'#CFE0EA'} stroke={MUREKKEP} lineWidth={4} />
    <Rect x={70} y={-60} width={70} height={120} fill={KAHVE} stroke={MUREKKEP} lineWidth={4} />
  </Node>;
/** Çadır */
const Cadir = (p: {x: number, y: number, c: string, ref?: any, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 1}>
    <Line points={[[-150, 0], [0, -200], [150, 0]]} closed fill={p.c} stroke={MUREKKEP} lineWidth={5} />
    <Line points={[[-35, 0], [0, -90], [35, 0]]} closed fill={MUREKKEP} />
  </Node>;

/** Takım: n çocuk (insan) */
function takim(par: Node, xs: number[], y: number, c: string, s = 0.75) {
  const l = xs.map(x => insan({x, y, s, govde: c}));
  l.forEach(i => par.add(i.node));
  return l;
}
const zipla = (l: ReturnType<typeof insan>[], kez = 2, y = 330) =>
  all(...l.map((k, i) => chain(waitFor(i * 0.06), loop(kez, () => k.node.y(y - 25, 0.18, easeOutCubic).to(y, 0.18, easeInCubic)))));

export default makeScene2D(function* (view) {
  zemin(view);
  yield altyazi(view);
  const yeniKok = () => { const r = createRef<Node>(); view.add(<Node ref={r} opacity={0} />); return r; };
  let onceki: Reference<Node> | null = null;
  function* gec(p: number, r: Reference<Node>) { yield* until(P(p) - 0.3); yield* gecis(onceki, r); onceki = r; }

  // ---------- 0: kanca ----------
  {
    const r = yeniKok();
    const c1 = createRef<Node>(), c2 = createRef<Node>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Bir yaz kampı" />
      <Cadir ref={c1} x={-520} y={120} c={YESIL} /><Cadir ref={c2} x={520} y={120} c={ALTIN} />
      <Rect y={345} width={1920} height={14} fill={ACIK} /></>);
    const xs = [-300, -180, -60, 60, 180, 300];
    const cocuk = xs.map((x, i) => insan({x, y: 330, s: 0.7, govde: i % 2 ? YILAN : KARTAL}));
    cocuk.forEach(c => r().add(c.node));
    yield* gecis(null, r); onceki = r;
    yield* all(zipla(cocuk, 2), ...cocuk.map(c => c.kolSag(-150, 0.4)));
    yield* until(K(0, 'Sıradan') - 0.1);
    yield* all(...cocuk.map(c => all(c.kolSag(-25, 0.3), c.node.rotation(3, 0.2).to(0, 0.2))));
    yield* until(K(0, 'Ama') - 0.1);
    const sol = [0, 2, 4], sag = [1, 3, 5];
    yield* all(bas().opacity(0, 0.3), c1().opacity(0.4, 0.4), c2().opacity(0.4, 0.4),
      ...sol.map((i, j) => cocuk[i].node.x(-760 + j * 130, 0.8, easeInOutCubic)),
      ...sag.map((i, j) => cocuk[i].node.x(500 + j * 130, 0.8, easeInOutCubic)));
    const dm = createRef<Txt>();
    r().add(<Txt ref={dm} y={-300} fontFamily={SANS} fontWeight={900} fontSize={140} fill={KIRMIZI} text="DÜŞMAN!" scale={0} />);
    yield* until(K(0, 'düşman') - 0.1);
    yield* all(dm().scale(1, 0.35, easeOutBack), ...sol.map(i => cocuk[i].kolSag(-110, 0.3)), ...sag.map(i => cocuk[i].kolSol(110, 0.3)));
    // bayrak + alev
    yield* until(K(0, 'bayraklar') - 0.15);
    const b = bayrak({x: -120, y: 300, c: KARTAL}), al = createRef<Node>(), kl = createRef<Node>();
    r().add(<>{b.node}{alev({x: -60, y: 110, s: 1, ref: al})}<Kulube ref={kl} x={250} y={300} s={0} /></>);
    yield* all(dm().opacity(0, 0.2), b.n().scale(0).scale(1, 0.3, easeOutBack), al().scale(1, 0.3, easeOutBack));
    yield titre(al, 10);
    yield* until(K(0, 'kulübeler') - 0.1);
    yield* kl().scale(0.8, 0.3, easeOutBack);
    yield* kl().rotation(-6, 0.08).to(6, 0.08).to(-6, 0.08).to(0, 0.08);
    // sence?
    yield* until(K(0, 'Sence') - 0.2);
    const k = yeniKok();
    const sen = insan({x: 0, y: 330, s: 1.2, govde: MOR}), soru = createRef<Txt>(), dm2 = createRef<Rect>();
    k().add(<><Baslik metin="Sen de katılır mıydın?" />{sen.node}
      <Txt ref={soru} x={260} y={-120} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={KIRMIZI} text="?" scale={0} />
      <Damga ref={dm2} x={-380} y={-100} metin="EMİN MİSİN?" boy={64} aci={-8} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* all(soru().scale(1, 0.5, easeOutElastic), sen.kolSag(-150, 0.4));
    yield* until(K(0, 'Cevap') - 0.1);
    yield* all(damgaVur(dm2), soru().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2));
    // başlık kartı
    yield* until(K(0, 've') - 0.2);
    const bk = yeniKok();
    bk().add(<Node />);
    yield* gecis(onceki, bk); onceki = bk;
    const f1 = bayrak({x: -560, y: 300, c: KARTAL}), f2 = bayrak({x: 560, y: 300, c: YILAN, yon: -1});
    bk().add(<><Cadir x={-300} y={300} c={YESIL} s={0.8} /><Cadir x={300} y={300} c={ALTIN} s={0.8} />{f1.node}{f2.node}</>);
    yield all(f1.dalga(5), f2.dalga(5));
    yield* baslikKarti(bk(), 11, 'Robbers Cave', 'Muzafer Sherif · 1954');
  }

  // ---------- 1: 1954 Oklahoma ----------
  {
    const r = yeniKok();
    const yil = createSignal(1900);
    const yt = createRef<Txt>(), yer = createRef<Txt>();
    r().add(<>
      <Txt ref={yt} y={-20} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text={() => String(Math.round(yil()))} />
      <Txt ref={yer} y={180} fontFamily={SERIF} fontWeight={700} fontSize={72} fill={MUREKKEP} text="Oklahoma · Robbers Cave Devlet Parkı" opacity={0} />
    </>);
    yield* gec(1, r);
    yield* yil(1954, 0.7, easeOutCubic);
    yield* until(K(1, 'Oklahoma') - 0.1);
    yield* all(yer().opacity(1, 0.4), yer().y(150, 0.4));
    yield* until(K(1, 'Psikolog') - 0.2);
    yield* all(yt().scale(0.35, 0.6, easeInOutCubic), yt().position([-680, -330], 0.6, easeInOutCubic),
               yer().scale(0.55, 0.6), yer().position([-480, -250], 0.6, easeInOutCubic));
    const sh = insan({x: -620, y: 330, s: 1.2, govde: KOYU}), ad = createRef<Txt>();
    r().add(<>{sh.node}<Txt ref={ad} x={-620} y={-80} fontFamily={SERIF} fontWeight={700} fontSize={44} fill={MUREKKEP} text="Muzafer Sherif" opacity={0} /></>);
    sh.node.scale(0);
    yield* all(sh.node.scale(1, 0.4, easeOutBack), ad().opacity(1, 0.4));
    yield* sh.kolSag(-90, 0.4);
    const ks = [...Array(8)].map((_, i) => insan({x: -100 + i * 125, y: 330, s: 0.6, govde: [KARTAL, YESIL, ALTIN, MOR][i % 4]}));
    ks.forEach(k => { k.node.scale(0); r().add(k.node); });
    const yas = createRef<Rect>();
    r().add(<Kart ref={yas} x={340} y={-130} w={360} h={110} scale={0}><Txt fontFamily={SANS} fontWeight={800} fontSize={54} fill={KIRMIZI} text="11–12 yaş" /></Kart>);
    yield* until(K(1, 'on') - 0.1);
    yield* all(sequence(0.08, ...ks.map(k => k.node.scale(1, 0.3, easeOutBack))), chain(waitFor(0.4), pop(yas)));
    yield* until(K(1, 'tanımayan') - 0.2);
    const sorular = createRefArray<Txt>();
    r().add(<>{ks.map(k => <Txt ref={sorular} x={k.node.x()} y={110} fontFamily={SERIF} fontWeight={700} fontSize={60} fill={GRI} text="?" scale={0} />)}</>);
    yield* sequence(0.06, ...sorular.map(s => s.scale(1, 0.3, easeOutBack)));
    yield* until(K(1, 'kampına') - 0.1);
    yield* all(...sorular.map(s => s.opacity(0, 0.3)), zipla(ks, 2));
  }

  // ---------- 2: görevliler araştırmacı ----------
  {
    const r = yeniKok();
    const g = insan({x: 0, y: 330, s: 1.3, govde: YESIL}), sapka = createRef<Rect>(), etk = createRef<Rect>(), pano = createRef<Node>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Çocuklar bilmiyor…" />{g.node}
      <Rect ref={sapka} x={0} y={-50} width={110} height={30} radius={8} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
      <Kart ref={etk} x={0} y={-160} w={540} h={90} fill={KREM} scale={0}><Txt fontFamily={SANS} fontWeight={800} fontSize={46} fill={YESIL} text="KAMP GÖREVLİSİ" /></Kart>
      <Node ref={pano} x={170} y={-20} scale={0} rotation={10}>
        <Rect width={130} height={170} radius={10} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        {[0, 1, 2, 3].map(i => <Line points={[[-45, -50 + i * 32], [45, -50 + i * 32]]} stroke={MOR} lineWidth={5} />)}
      </Node></>);
    yield* gec(2, r);
    yield* pop(etk);
    yield* until(K(2, 'aslında') - 0.1);
    yield* etk().scale.x(0, 0.2);
    etk().childAs<Txt>(0).text('ARAŞTIRMACI'); etk().childAs<Txt>(0).fill(KIRMIZI); etk().stroke(KIRMIZI);
    yield* all(etk().scale.x(1, 0.25, easeOutBack), pop(pano), g.kolSag(-60, 0.4));
    // iki grup
    yield* until(K(2, 'Çocuklar') - 0.2);
    const k = yeniKok();
    const duvar = createRef<Rect>(), sol = createRef<Node>(), sag = createRef<Node>(), s1 = createRef<Txt>(), s2 = createRef<Txt>();
    k().add(<><Baslik metin="İki ayrı grup" /><Node ref={sol} /><Node ref={sag} />
      <Rect ref={duvar} x={0} y={60} width={40} height={0} offsetY={1} fill={'#4F7A5A'} radius={10} />
      <Txt ref={s1} x={-480} y={-120} fontFamily={SERIF} fontWeight={700} fontSize={120} fill={GRI} text="?" scale={0} />
      <Txt ref={s2} x={480} y={-120} fontFamily={SERIF} fontWeight={700} fontSize={120} fill={GRI} text="?" scale={0} /></>);
    duvar().y(340);
    const a = takim(sol(), [-700, -580, -460, -340], 330, KARTAL, 0.7), b = takim(sag(), [340, 460, 580, 700], 330, YILAN, 0.7);
    [...a, ...b].forEach(c => c.node.x(c.node.x() * 0.3));
    yield* gecis(onceki, k); onceki = k;
    yield* all(...a.map((c, i) => c.node.x(-700 + i * 120, 0.7, easeInOutCubic)), ...b.map((c, i) => c.node.x(340 + i * 120, 0.7, easeInOutCubic)));
    yield* until(K(2, 'ilk') - 0.1);
    yield* duvar().height(560, 0.7, easeOutBack);
    yield* until(K(2, 'haberleri') - 0.1);
    yield* all(s1().scale(1, 0.4, easeOutBack), chain(waitFor(0.2), s2().scale(1, 0.4, easeOutBack)));
    yield* all(s1().rotation(10, 0.2).to(-10, 0.2).to(0, 0.2), s2().rotation(-10, 0.2).to(10, 0.2).to(0, 0.2));
  }

  // ---------- 3: grup kimliği ----------
  {
    const r = yeniKok();
    const sol = createRef<Node>(), sag = createRef<Node>(), dalga = createRefArray<Line>(), ad1 = createRef<Txt>(), ad2 = createRef<Txt>();
    r().add(<><Baslik metin="Her grup kendi içinde kaynaşıyor" boy={76} />
      <Node ref={sol} /><Node ref={sag} />
      {[0, 1, 2].map(i => <Line ref={dalga} points={[...Array(9)].map((_, j) => [-880 + j * 80, 0 + (j % 2 ? 18 : -18)] as [number, number])} y={200 + i * 40} stroke={SU} lineWidth={8} lineCap="round" opacity={0} />)}
      <Line points={[[100, 330], [400, 200], [600, 260], [880, 120]]} stroke={'#9AB58A'} lineWidth={12} lineCap="round" lineDash={[20, 16]} />
      <Txt ref={ad1} x={-480} y={-250} fontFamily={SANS} fontWeight={900} fontSize={70} fill={KARTAL} text="KARTALLAR" scale={0} />
      <Txt ref={ad2} x={480} y={-250} fontFamily={SANS} fontWeight={900} fontSize={60} fill={YILAN} text="ÇINGIRAKLI YILANLAR" scale={0} /></>);
    const a = takim(sol(), [-760, -620, -480, -340], 250, KARTAL, 0.6);
    const b = takim(sag(), [160, 280, 400, 520], 300, YILAN, 0.6);
    yield* gec(3, r);
    yield* all(...a.map((c, i) => c.kolSag(-120, 0.4)), ...b.map(c => c.kolSol(100, 0.4)));
    yield* until(K(3, 'yüzüyor') - 0.15);
    yield* all(...dalga.map(d => d.opacity(1, 0.3)), ...a.map(c => c.node.y(280, 0.4)));
    yield loop(6, () => all(...dalga.map((d, i) => d.x(i % 2 ? 40 : -40, 0.4).to(0, 0.4)), ...a.map(c => c.kolSol(160, 0.4).to(25, 0.4))));
    yield* until(K(3, 'yürüyüş') - 0.1);
    yield* all(...b.map((c, i) => all(c.node.position([340 + i * 110, 240 - i * 10], 1.4, easeInOutCubic), loop(3, () => c.node.rotation(4, 0.22).to(-4, 0.22)))));
    yield* until(K(3, 'Kartallar') - 0.1);
    yield* ad1().scale(1, 0.4, easeOutBack);
    yield* until(K(3, 'Çıngıraklı') - 0.1);
    yield* ad2().scale(1, 0.4, easeOutBack);
    yield* until(K(3, 'bayraklarını') - 0.2);
    const f1 = bayrak({x: -880, y: 100, c: KARTAL, s: 0}), f2 = bayrak({x: 880, y: 100, c: YILAN, yon: -1, s: 0});
    r().add(<>{f1.node}{f2.node}</>);
    yield* all(f1.n().scale(0.8, 0.4, easeOutBack), f2.n().scale(0.8, 0.4, easeOutBack));
    yield all(f1.dalga(4), f2.dalga(4));
  }

  // ---------- 4: yarışmalar ----------
  {
    const r = yeniKok();
    const kartlar = createRefArray<Rect>(), kupa = createRef<Node>(), mad = createRef<Node>(), cak = createRef<Node>(), bos = createRef<Node>(), bas = createRef<Txt>();
    const veri: [string, string][] = [['Beyzbol', 'Beyzbol'], ['Halat çekme', 'halat'], ['Yarışmalar', 'yarışmalar']];
    r().add(<><Baslik ref={bas} metin="İki grup karşılaşıyor" />
      {veri.map(([t], i) => <Kart ref={kartlar} x={-560 + i * 560} y={-160} w={420} h={130} kenar={[KARTAL, ALTIN, YILAN][i]} scale={0}>
        <Txt fontFamily={SERIF} fontWeight={700} fontSize={56} fill={MUREKKEP} text={t} /></Kart>)}
      <Node ref={kupa} x={-450} y={150} scale={0}>
        <Line points={[[-80, -120], [80, -120], [60, 0], [-60, 0]]} closed radius={20} fill={ALTIN} stroke={MUREKKEP} lineWidth={5} />
        <Rect y={30} width={30} height={60} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
        <Rect y={75} width={120} height={30} radius={6} fill={KAHVE} stroke={MUREKKEP} lineWidth={4} />
      </Node>
      <Node ref={mad} x={-150} y={130} scale={0}>
        <Line points={[[-30, -110], [0, -40], [30, -110]]} stroke={YILAN} lineWidth={14} />
        <Circle y={0} size={110} fill={ALTIN} stroke={MUREKKEP} lineWidth={5} /><Yildiz x={0} y={0} s={34} c={'#FFF3C4'} />
      </Node>
      <Node ref={cak} x={150} y={150} scale={0} rotation={-20}>
        <Rect width={180} height={50} radius={20} fill={YILAN} stroke={MUREKKEP} lineWidth={5} />
        <Line points={[[80, -10], [200, -40], [210, -20], [80, 10]]} closed fill={'#D9DDE2'} stroke={MUREKKEP} lineWidth={4} />
      </Node>
      <Node ref={bos} x={530} y={150} scale={0}>
        <Rect width={240} height={180} radius={12} fill={KREM} stroke={MUREKKEP} lineWidth={5} lineDash={[16, 10]} />
        <Txt fontFamily={SANS} fontWeight={900} fontSize={110} fill={GRI} text="0" />
        <Txt y={130} fontFamily={SANS} fontWeight={800} fontSize={40} fill={GRI} text="kaybedene" />
      </Node></>);
    yield* gec(4, r);
    for (let i = 0; i < 3; i++) { yield* until(K(4, veri[i][1]) - 0.1); yield* pop(kartlar[i]); }
    yield* until(K(4, 'kupa') - 0.1); yield* all(pop(kupa), kupa().rotation(-8, 0.15).to(0, 0.2));
    yield* until(K(4, 'madalya') - 0.1); yield* all(pop(mad), mad().rotation(10, 0.15).to(0, 0.2));
    yield* until(K(4, 'çakı') - 0.1); yield* pop(cak);
    yield* until(K(4, 'Kaybedene') - 0.1);
    yield* all(pop(bos), ...kartlar.map(k => k.opacity(0.4, 0.3)));
    yield* bos().rotation(-4, 0.12).to(4, 0.12).to(0, 0.12);
  }

  // ---------- 5: gerilim ----------
  {
    const r = yeniKok();
    const ter = createSignal(0.1), b1 = createRef<Rect>(), b2 = createRef<Rect>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Gerilim tırmanıyor!" renk={KIRMIZI} />
      <Node x={820} y={0}>
        <Rect width={60} height={460} radius={30} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        <Rect y={210} offsetY={1} width={36} height={() => ter() * 420} radius={18} fill={KIRMIZI} />
        <Circle y={240} size={100} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={5} />
      </Node>
      <Balon ref={b1} x={-500} y={-180} metin="“Korkaklar!”" boy={50} />
      <Balon ref={b2} x={200} y={-180} metin="“Pis yılanlar!”" boy={50} /></>);
    const a = takim(r(), [-760, -640, -520], 330, KARTAL, 0.7), b = takim(r(), [420, 540, 660], 330, YILAN, 0.7);
    yield* gec(5, r);
    yield* ter(0.25, 0.6);
    yield* until(K(5, 'lakaplar') - 0.1);
    yield* all(balonAc(b1), a[1].kolSag(-140, 0.3), ter(0.4, 0.5));
    yield* until(K(5, 'hakaretler') - 0.1);
    yield* all(balonAc(b2), b[1].kolSol(140, 0.3), ter(0.55, 0.5));
    yield* until(K(5, 'Sonra') - 0.1);
    const f = bayrak({x: -100, y: 300, c: KARTAL}), al = createRef<Node>();
    r().add(<>{f.node}{alev({x: -50, y: 110, ref: al})}</>);
    yield* all(b1().opacity(0, 0.2), b2().opacity(0, 0.2), al().scale(1, 0.3, easeOutBack), ter(0.7, 0.5));
    yield titre(al, 8);
    yield* until(K(5, 'baskınları') - 0.15);
    const kl = createRef<Node>(), yat = createRef<Rect>();
    r().add(<><Kulube ref={kl} x={-260} y={300} s={0} />
      <Rect ref={yat} x={120} y={300} width={200} height={50} offsetY={1} radius={8} fill={MAVI} stroke={MUREKKEP} lineWidth={4} opacity={0} /></>);
    yield* all(al().opacity(0, 0.3), f.n().opacity(0, 0.3), kl().scale(0.75, 0.35, easeOutBack), ter(0.85, 0.5));
    yield* kl().rotation(-6, 0.08).to(6, 0.08).to(-6, 0.08).to(0, 0.08);
    yield* until(K(5, 'devrilen') - 0.1);
    yield* all(yat().opacity(1, 0.2), yat().rotation(-80, 0.4, easeInCubic));
    yield* until(K(5, 'Görevliler') - 0.15);
    const g = insan({x: 0, y: 330, s: 1.0, govde: YESIL});
    r().add(g.node); g.node.y(700);
    yield* all(g.node.y(330, 0.4, easeOutBack), g.kolSol(90, 0.4), g.kolSag(-90, 0.4), ter(1, 0.4), kl().opacity(0.3, 0.3), yat().opacity(0.3, 0.3),
               ...a.map(c => c.node.x(c.node.x() - 60, 0.4)), ...b.map(c => c.node.x(c.node.x() + 60, 0.4)));
    yield* r().x(10, 0.05).to(-10, 0.05).to(0, 0.05);
  }

  // ---------- 6: bir araya getir ----------
  {
    const r = yeniKok();
    const nas = createRef<Txt>(), kartlar = createRefArray<Rect>(), bas = createRef<Txt>(), kivilcim = createRefArray<Line>();
    const veri = ['yemek', 'film', 'havai'];
    r().add(<><Txt ref={nas} y={-40} fontFamily={SERIF} fontWeight={700} fontSize={130} fill={KIRMIZI} text="Nasıl barıştırırsın?" scale={0} />
      <Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={84} fill={MUREKKEP} text="1. deneme: Bir araya getir" opacity={0} />
      {['Birlikte yemek', 'Birlikte film', 'Havai fişek'].map((t, i) => <Kart ref={kartlar} x={-560 + i * 560} y={0} w={460} h={360} kenar={[ALTIN, MOR, KIRMIZI][i]} scale={0}>
        {i === 0 ? <Node y={-50}><Circle size={150} fill={KREM} stroke={MUREKKEP} lineWidth={5} /><Circle size={90} fill={ALTIN} /><Line points={[[-110, -60], [-110, 60]]} stroke={MUREKKEP} lineWidth={8} /><Line points={[[110, -60], [110, 60]]} stroke={MUREKKEP} lineWidth={8} /></Node>
          : i === 1 ? <Node y={-50}><Rect width={200} height={130} radius={10} fill={KOYU} /><Line points={[[-30, -40], [40, 0], [-30, 40]]} closed fill={BEYAZ} /></Node>
          : <Node y={-50}>{[0, 1, 2, 3, 4, 5, 6, 7].map(j => <Line ref={kivilcim} points={[[0, 0], [0, -80]]} rotation={j * 45} stroke={[KIRMIZI, ALTIN, YESIL, MAVI][j % 4]} lineWidth={10} lineCap="round" end={0} />)}</Node>}
        <Txt y={110} fontFamily={SERIF} fontWeight={700} fontSize={50} fill={MUREKKEP} text={t} />
      </Kart>)}</>);
    yield* gec(6, r);
    yield* nas().scale(1, 0.5, easeOutBack);
    yield* until(K(6, 'Araştırmacılar') - 0.1);
    yield* all(nas().opacity(0, 0.3), bas().opacity(1, 0.4));
    yield* until(K(6, 'yemek') - 0.1); yield* pop(kartlar[0]);
    yield* until(K(6, 'film') - 0.1); yield* pop(kartlar[1]);
    yield* until(K(6, 'havai') - 0.1); yield* pop(kartlar[2]);
    yield loop(1, () => chain(all(...kivilcim.map(k => k.end(1, 0.3))), all(...kivilcim.map(k => k.start(1, 0.3))), all(...kivilcim.map(k => all(k.start(0, 0), k.end(0, 0))))));
  }

  // ---------- 7: yemek savaşı ----------
  {
    const r = yeniKok();
    const sonuc = createRef<Txt>(), dm = createRef<Rect>(), bas = createRef<Txt>();
    r().add(<><Txt ref={sonuc} y={-40} fontFamily={SERIF} fontWeight={700} fontSize={170} fill={KIRMIZI} text="Sonuç?" scale={0} />
      <Baslik ref={bas} metin="Yemekhane savaş alanı!" renk={KIRMIZI} />
      <Rect x={0} y={190} width={1100} height={40} radius={10} fill={KAHVE} stroke={MUREKKEP} lineWidth={5} />
      <Damga ref={dm} x={0} y={-150} metin="YETMEDİ" boy={90} aci={-6} /></>);
    bas().opacity(0);
    const a = takim(r(), [-760, -640, -520], 330, KARTAL, 0.7), b = takim(r(), [520, 640, 760], 330, YILAN, 0.7);
    [...a, ...b].forEach(c => c.node.opacity(0));
    yield* gec(7, r);
    yield* sonuc().scale(1, 0.4, easeOutBack);
    yield* until(K(7, 'Yemekhane') - 0.1);
    yield* all(sonuc().opacity(0, 0.2), bas().opacity(1, 0.3), ...[...a, ...b].map(c => c.node.opacity(1, 0.3)));
    // uçan yiyecekler
    const ucan = (x0: number, x1: number, c: string, sz: number, i: number) => {
      const t = createRef<Node>();
      r().add(<Node ref={t} x={x0} y={100} scale={0}><Circle size={sz} fill={c} stroke={MUREKKEP} lineWidth={3} /></Node>);
      const h = createSignal(0);
      t().position(() => [x0 + (x1 - x0) * h(), 100 - Math.sin(h() * Math.PI) * 260]);
      return chain(waitFor(i * 0.25), t().scale(1, 0.1), h(1, 0.8, linear), t().opacity(0, 0.1));
    };
    yield* until(K(7, 'Ekmekler') - 0.1);
    yield* all(...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ucan(i % 2 ? 600 : -600, i % 2 ? -600 : 600, [TURUNCU, BEYAZ, '#F2E6C9', ALTIN][i % 4], 50 + (i % 3) * 15, i)),
               ...a.map(c => loop(3, () => c.kolSag(-150, 0.25).to(-30, 0.25))), ...b.map(c => loop(3, () => c.kolSol(150, 0.25).to(30, 0.25))));
    yield* until(K(7, 'Sadece') - 0.1);
    yield* damgaVur(dm);
  }

  // ---------- 8: ortak hedef: su + film parası ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), dep = createRef<Node>(), musluk = createRef<Node>(), x = createRef<Txt>();
    r().add(<><Txt ref={bas} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={150} fill={YESIL} text="Ortak hedef!" scale={0} />
      <Node ref={dep} x={0} y={-60} opacity={0}>
        <Rect y={-120} width={260} height={220} radius={20} fill={MAVI} stroke={MUREKKEP} lineWidth={6} />
        <Txt y={-120} fontFamily={SANS} fontWeight={900} fontSize={56} fill={BEYAZ} text="SU" />
        <Line points={[[0, -10], [0, 120], [80, 120]]} stroke={GRI} lineWidth={22} />
        <Node ref={musluk} x={90} y={130}><Rect width={50} height={40} fill={GRI} stroke={MUREKKEP} lineWidth={4} /></Node>
      </Node>
      <Txt ref={x} x={190} y={190} fontFamily={SANS} fontWeight={900} fontSize={100} fill={KIRMIZI} text="✗" scale={0} /></>);
    yield* gec(8, r);
    yield* bas().scale(1, 0.5, easeOutElastic);
    yield* until(K(8, 'Kampın') - 0.15);
    yield* all(bas().scale(0.5, 0.5), bas().y(-400, 0.5), dep().opacity(1, 0.4));
    const damla = createRef<Circle>();
    r().add(<Circle ref={damla} x={90} y={100} size={24} fill={SU} />);
    yield* all(damla().y(260, 0.4, easeInCubic), damla().opacity(0, 0.4));
    yield* x().scale(1, 0.3, easeOutBack);
    yield* until(K(8, 'İki') - 0.1);
    const a = takim(r(), [-760, -640], 330, KARTAL, 0.7), b = takim(r(), [640, 760], 330, YILAN, 0.7);
    yield* all(...a.map((c, i) => c.node.x(-300 + i * 110, 0.8, easeOutCubic)), ...b.map((c, i) => c.node.x(300 - i * 110, 0.8, easeOutCubic)),
               ...a.map(c => c.kolSag(-100, 0.5)), ...b.map(c => c.kolSol(100, 0.5)));
    yield* musluk().rotation(20, 0.2).to(-20, 0.2).to(0, 0.2);
    // film parası
    yield* until(K(8, 'film') - 0.2);
    const k = yeniKok();
    const kav = createRef<Node>(), para = createRefArray<Circle>(), dolu = createSignal(0), ok = createRef<Txt>();
    k().add(<><Baslik metin="Film için para" />
      <Node ref={kav} x={0} y={60}>
        <Rect width={260} height={300} radius={30} fill={'rgba(255,255,255,0.4)'} stroke={MUREKKEP} lineWidth={6} />
        <Rect y={140} offsetY={1} width={230} height={() => dolu() * 270} radius={22} fill={ALTIN} />
      </Node>
      {[...Array(10)].map((_, i) => <Circle ref={para} x={i < 5 ? -700 + i * 50 : 500 + (i - 5) * 50} y={0} size={60} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />)}
      <Txt ref={ok} y={300} fontFamily={SANS} fontWeight={900} fontSize={70} fill={YESIL} text="Birleştirdiler ✓" opacity={0} /></>);
    const a2 = takim(k(), [-760, -620], 330, KARTAL, 0.7), b2 = takim(k(), [620, 760], 330, YILAN, 0.7);
    yield* gecis(onceki, k); onceki = k;
    yield* until(K(8, 'yetmedi') - 0.1);
    yield* all(kav().rotation(-5, 0.15).to(5, 0.15).to(0, 0.15));
    yield* until(K(8, 'birleştirdiler') - 0.3);
    yield* all(sequence(0.1, ...para.map(p => all(p.position([0, 60], 0.45, easeInOutCubic), chain(waitFor(0.35), p.opacity(0, 0.1))))),
               dolu(0.85, 1.4, easeInOutCubic), ...a2.map(c => c.kolSag(-120, 0.4)), ...b2.map(c => c.kolSol(120, 0.4)));
    yield* ok().opacity(1, 0.3);
  }

  // ---------- 9: kamyon ----------
  {
    const r = yeniKok();
    const kam = createRef<Node>(), ip = createRef<Line>(), teker = createRefArray<Circle>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Yemek kamyonu yolda kaldı!" />
      <Rect y={345} width={1920} height={14} fill={ACIK} />
      <Node ref={kam} x={560} y={230}>
        <Rect x={-60} y={-60} width={320} height={190} radius={10} fill={BEYAZ} stroke={MUREKKEP} lineWidth={6} />
        <Rect x={160} y={-20} width={140} height={110} radius={14} fill={ALTIN} stroke={MUREKKEP} lineWidth={6} />
        <Rect x={175} y={-45} width={80} height={45} fill={'#CFE0EA'} stroke={MUREKKEP} lineWidth={4} />
        <Txt x={-60} y={-60} fontFamily={SANS} fontWeight={900} fontSize={40} fill={KIRMIZI} text="YEMEK" />
        {[-160, 40, 180].map(x => <Circle ref={teker} x={x} y={50} size={80} fill={KOYU} stroke={MUREKKEP} lineWidth={4} />)}
      </Node>
      <Line ref={ip} points={[[-820, 180], [340, 180]]} stroke={KAHVE} lineWidth={12} end={0} /></>);
    yield* gec(9, r);
    yield* kam().rotation(-2, 0.15).to(2, 0.15).to(0, 0.15);
    yield* until(K(9, 'Çocuklar') - 0.1);
    yield* ip().end(1, 0.6);
    const xs = [-760, -640, -520, -400, -280, -160];
    const cl = xs.map((x, i) => insan({x, y: 330, s: 0.7, govde: i % 2 ? YILAN : KARTAL}));
    cl.forEach(c => { c.node.opacity(0); r().add(c.node); c.kolSag(-80); c.kolSol(80); });
    yield* sequence(0.08, ...cl.map(c => c.node.opacity(1, 0.25)));
    yield* until(K(9, 'çektiler') - 0.2);
    const grp = [...cl.map(c => c.node)];
    yield* all(...grp.map(n => all(n.x(n.x() - 180, 2.0, easeInOutCubic), n.rotation(-12, 0.3))), kam().x(380, 2.0, easeInOutCubic),
               ip().points([[-1000, 180], [160, 180]], 2.0, easeInOutCubic), ...teker.map(t => t.rotation(-360, 2.0)));
    yield* until(K(9, 'Bir') - 0.1);
    const sl = createRef<Txt>();
    r().add(<Txt ref={sl} y={-250} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={60} fill={YESIL} text="aynı halat, aynı yön" opacity={0} />);
    yield* all(sl().opacity(1, 0.4), ...grp.map(n => n.rotation(0, 0.3)));
    yield* until(K(9, 'şimdi') - 0.1);
    yield* zipla(cl, 2);
  }

  // ---------- 10: aynı otobüs ----------
  {
    const r = yeniKok();
    const oto = createRef<Node>(), cam = createRefArray<Node>(), bas = createRef<Txt>(), ark = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Kampın sonunda…" />
      <Rect y={345} width={1920} height={14} fill={ACIK} />
      <Node ref={oto} x={1300} y={200}>
        <Rect width={900} height={300} radius={40} fill={ALTIN} stroke={MUREKKEP} lineWidth={7} />
        {[0, 1, 2, 3, 4, 5].map(i => <Node ref={cam} x={-340 + i * 130} y={-50}>
          <Rect width={100} height={90} radius={10} fill={'#CFE0EA'} stroke={MUREKKEP} lineWidth={4} />
          <Circle y={0} size={40} fill={KREM} stroke={MUREKKEP} lineWidth={3} opacity={0} />
          <Rect y={34} width={46} height={26} radius={8} fill={i % 2 ? YILAN : KARTAL} opacity={0} />
        </Node>)}
        {[-270, 270].map(x => <Circle x={x} y={150} size={110} fill={KOYU} stroke={MUREKKEP} lineWidth={5} />)}
      </Node>
      <Txt ref={ark} y={-270} fontFamily={SANS} fontWeight={900} fontSize={90} fill={YESIL} text="Düşmanlar arkadaş oldu!" scale={0} /></>);
    yield* gec(10, r);
    yield* oto().x(0, 1.2, easeOutCubic);
    yield* until(K(10, 'Çocuklar') - 0.1);
    yield* sequence(0.15, ...cam.map(c => all(c.childAs<Circle>(1).opacity(1, 0.2), c.childAs<Rect>(2).opacity(1, 0.2), c.scale(1.12, 0.15).to(1, 0.15))));
    yield* until(K(10, 'Düşmanlar') - 0.1);
    yield* all(bas().opacity(0, 0.2), ark().scale(1, 0.5, easeOutElastic));
    yield* all(oto().x(-60, 0.8, easeInOutCubic), loop(3, () => oto().y(192, 0.12).to(200, 0.12)));
  }

  // ---------- 11: Sherif'in sonucu ----------
  {
    const r = yeniKok();
    const k1 = createRef<Rect>(), k2 = createRef<Rect>(), ok1 = createRef<Txt>(), ok2 = createRef<Txt>(), s1 = createRef<Txt>(), s2 = createRef<Txt>();
    r().add(<><Baslik metin="Sherif'in sonucu" />
      <Kart ref={k1} x={-300} y={-160} w={900} h={140} fill={'#FDEEE8'} kenar={KIRMIZI} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={52} fill={MUREKKEP} text="Kıt kaynak + rekabet" /></Kart>
      <Txt ref={ok1} x={260} y={-160} fontFamily={SANS} fontWeight={900} fontSize={90} fill={MUREKKEP} text="→" opacity={0} />
      <Txt ref={s1} x={560} y={-160} fontFamily={SANS} fontWeight={900} fontSize={70} fill={KIRMIZI} text="DÜŞMANLIK" scale={0} />
      <Kart ref={k2} x={-300} y={110} w={900} h={140} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={52} fill={MUREKKEP} text="Ortak, zor bir hedef" /></Kart>
      <Txt ref={ok2} x={260} y={110} fontFamily={SANS} fontWeight={900} fontSize={90} fill={MUREKKEP} text="→" opacity={0} />
      <Txt ref={s2} x={560} y={110} fontFamily={SANS} fontWeight={900} fontSize={70} fill={YESIL} text="BARIŞ" scale={0} /></>);
    yield* gec(11, r);
    yield* until(K(11, 'Düşmanlığı') - 0.1);
    yield* all(pop(k1), chain(waitFor(0.4), ok1().opacity(1, 0.2)));
    yield* until(K(11, 'doğurur') - 0.15);
    yield* all(s1().scale(1, 0.35, easeOutBack), chain(waitFor(0.3), s1().rotation(-4, 0.1).to(4, 0.1).to(0, 0.1)));
    yield* until(K(11, 'Barışı') - 0.1);
    yield* all(pop(k2), chain(waitFor(0.4), ok2().opacity(1, 0.2)));
    yield* until(K(11, 'getirir') - 0.15);
    yield* all(s2().scale(1, 0.4, easeOutElastic));
  }

  // ---------- 12: Ama dur! 1953 ----------
  {
    const r = yeniKok();
    const d = createRef<Txt>(), d2 = createRef<Txt>();
    r().add(<><Txt ref={d} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={170} fill={KIRMIZI} text="Ama dur!" scale={2} opacity={0} />
      <Txt ref={d2} y={110} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={80} fill={MUREKKEP} text="Hikâye burada bitmiyor…" opacity={0} /></>);
    yield* gec(12, r);
    yield* all(d().opacity(1, 0.15), d().scale(1, 0.35, easeOutBack), chain(waitFor(0.6), d2().opacity(1, 0.5)));
    yield* until(K(12, 'Bir') - 0.2);
    const k = yeniKok();
    const ip1 = createRef<Line>(), cd = createRef<Node>(), elb = createRefArray<Node>(), bas = createRef<Txt>();
    const f = bayrak({x: 560, y: 320, c: MOR});
    k().add(<><Baslik ref={bas} metin="1953 · New York: ilk deneme" boy={76} />
      <Rect y={345} width={1920} height={14} fill={ACIK} />
      <Line ref={ip1} points={[[-800, -80], [-300, -80]]} stroke={KAHVE} lineWidth={5} />
      {[0, 1, 2].map(i => <Node ref={elb} x={-720 + i * 170} y={-40}>
        <Line points={[[-50, -40], [-20, -55], [20, -55], [50, -40], [40, 60], [-40, 60]]} closed fill={[KARTAL, ALTIN, YESIL][i]} stroke={MUREKKEP} lineWidth={4} />
      </Node>)}
      <Cadir ref={cd} x={0} y={340} c={YESIL} />{f.node}</>);
    const gz = insan({x: -1100, y: 330, s: 0.9, govde: KOYU});
    k().add(gz.node);
    yield* gecis(onceki, k); onceki = k;
    yield* until(K(12, 'Görevliler') - 0.1);
    yield* all(gz.node.x(-560, 0.8, easeOutCubic), loop(2, () => gz.node.rotation(4, 0.2).to(-4, 0.2)));
    yield* until(K(12, 'kıyafetlerini') - 0.15);
    yield* sequence(0.12, ...elb.map(e => all(e.position([gz.node.x(), 180], 0.4, easeInOutCubic), e.scale(0.2, 0.4), chain(waitFor(0.3), e.opacity(0, 0.1)))));
    yield* until(K(12, 'ipini') - 0.15);
    yield* all(gz.node.x(450, 0.6, easeInOutCubic), chain(waitFor(0.5), all(f.bez().y(150, 0.5, easeInCubic), f.bez().opacity(0.4, 0.5))));
    yield* until(K(12, 'çadırı') - 0.15);
    yield* all(gz.node.x(120, 0.4), chain(waitFor(0.3), all(cd().scale.y(0.25, 0.35, easeInCubic), cd().rotation(8, 0.35))));
  }

  // ---------- 13: çocuklar fark etti ----------
  {
    const r = yeniKok();
    const ul = createRef<Txt>(), bl = createRef<Rect>(), dm = createRef<Rect>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Ama çocuklar düşman olmadı" boy={76} />
      <Txt ref={ul} x={0} y={-150} fontFamily={SERIF} fontWeight={700} fontSize={200} fill={ALTIN} text="!" scale={0} />
      <Balon ref={bl} x={0} y={-170} metin={'“Belki de sadece tepkimizi\ngörmek istediniz.”'} boy={52} />
      <Damga ref={dm} x={0} y={-10} metin="DENEY YARIDA KALDI" boy={70} aci={-6} /></>);
    const xs = [-600, -460, -320, 320, 460, 600];
    const cl = xs.map((x, i) => insan({x, y: 330, s: 0.8, govde: i < 3 ? MOR : TURUNCU}));
    cl.forEach(c => r().add(c.node));
    yield* gec(13, r);
    yield* all(...cl.map((c, i) => c.node.x(-300 + i * 120, 1.0, easeInOutCubic)), ...cl.map(c => c.kolSag(-70, 0.6)), ...cl.map(c => c.kolSol(70, 0.6)));
    yield* until(K(13, 'Hileyi') - 0.1);
    yield* all(ul().scale(1, 0.4, easeOutBack), zipla(cl, 1));
    yield* until(K(13, 'Biri') - 0.1);
    yield* all(ul().opacity(0, 0.2), cl[2].kolSag(-150, 0.3));
    yield* until(K(13, '"Belki') - 0.1);
    yield* balonAc(bl);
    yield* until(K(13, 'Deney') - 0.1);
    yield* all(bl().opacity(0.3, 0.3), damgaVur(dm));
  }

  // ---------- 14: Gina Perry ----------
  {
    const r = yeniKok();
    const kitap = createRef<Node>(), kapak = createRef<Rect>(), ad = createRef<Txt>(), yil = createRef<Txt>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Arşivlerdeki gerçek" />
      <Node ref={kitap} x={-420} y={30} scale={0}>
        <Rect x={130} width={260} height={360} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        {[0, 1, 2, 3, 4].map(i => <Line points={[[40, -120 + i * 50], [220, -120 + i * 50]]} stroke={ACIK} lineWidth={8} />)}
        <Rect ref={kapak} x={-130} width={260} height={360} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={5} />
        <Txt x={-130} y={-40} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={BEYAZ} text={'The\nLost Boys'} textAlign="center" />
      </Node>
      <Txt ref={ad} x={-420} y={-250} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={MUREKKEP} text="Gina Perry" opacity={0} />
      <Txt ref={yil} x={-420} y={290} fontFamily={SANS} fontWeight={900} fontSize={60} fill={KIRMIZI} text="2018" opacity={0} /></>);
    yield* gec(14, r);
    yield* until(K(14, 'Gina') - 0.1);
    yield* all(ad().opacity(1, 0.3), pop(kitap));
    yield* until(K(14, 'kitap') - 0.2);
    yield* all(yil().opacity(1, 0.3), kitap().rotation(-4, 0.15).to(0, 0.15));
    yield* until(K(14, 'Robbers') - 0.1);
    const g = insan({x: 300, y: 330, s: 1.0, govde: YESIL}), c = insan({x: 560, y: 330, s: 0.7, govde: KARTAL});
    const fis = createRef<Rect>();
    r().add(<>{g.node}{c.node}<Balon ref={fis} x={420} y={-150} metin="“Hadi, gidin!”" boy={50} /></>);
    g.node.opacity(0); c.node.opacity(0);
    yield* all(g.node.opacity(1, 0.3), c.node.opacity(1, 0.3), g.kolSag(-70, 0.4));
    yield* until(K(14, 'kışkırttığını') - 0.1);
    yield* all(balonAc(fis), c.node.rotation(-6, 0.15).to(6, 0.15).to(0, 0.15));
    yield* until(K(14, 'kibritleri') - 0.15);
    const kb = createRef<Node>(), al = createRef<Node>();
    r().add(<Node ref={kb} x={430} y={60} scale={0} rotation={-30}>
      <Rect width={18} height={150} radius={4} fill={'#E8C99A'} stroke={MUREKKEP} lineWidth={3} />
      <Circle y={-80} size={34} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={3} />
      {alev({x: 0, y: -90, ref: al})}
    </Node>);
    yield* all(fis().opacity(0, 0.2), pop(kb), g.kolSag(-120, 0.3));
    yield* all(al().scale(0.6, 0.3, easeOutBack));
    yield titre(al, 8);
    yield* until(K(14, 'Yani') - 0.1);
    const dm = createRef<Rect>();
    r().add(<Damga ref={dm} x={400} y={-260} metin="KENDİLİĞİNDEN DEĞİL" boy={56} aci={-6} />);
    yield* damgaVur(dm);
  }

  // ---------- 15: 3 ders ----------
  {
    const r = yeniKok();
    const ders = createRef<Txt>(), yild = createRefArray<Line>();
    r().add(<><Txt y={-180} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text={'Peki bu senin hayatında\nne işe yarar?'} textAlign="center" />
      <Txt ref={ders} y={110} fontFamily={SANS} fontWeight={800} fontSize={150} fill={KIRMIZI} text="3 DERS" scale={0} />
      {[0, 1, 2].map(i => <Yildiz ref={yild} x={-260 + i * 260} y={260} s={30} c={ALTIN} />)}</>);
    yild.forEach(y => y.scale(0));
    yield* gec(15, r);
    yield* until(K(15, 'Üç') - 0.1);
    yield* all(ders().scale(1, 0.5, easeOutElastic), sequence(0.15, ...yild.map(y => all(y.scale(1, 0.4, easeOutBack), y.rotation(180, 0.6)))));
  }

  // ---------- 16: ders 1 ----------
  {
    const r = yeniKok();
    const c1 = createRef<Circle>(), c2 = createRef<Circle>(), t1 = createRef<Txt>(), t2 = createRef<Txt>(), sim = createRef<Txt>(), x = createRef<Txt>();
    r().add(<>{dersBas(1, '“Biz ve onlar” tuzağına düşme!')}
      <Circle ref={c1} x={-420} y={20} size={460} fill={'rgba(91,125,184,0.18)'} stroke={KARTAL} lineWidth={8} scale={0} />
      <Circle ref={c2} x={420} y={20} size={460} fill={'rgba(200,55,45,0.15)'} stroke={YILAN} lineWidth={8} scale={0} />
      <Txt ref={t1} x={-420} y={-150} fontFamily={SANS} fontWeight={900} fontSize={70} fill={KARTAL} text="BİZ" opacity={0} />
      <Txt ref={t2} x={420} y={-150} fontFamily={SANS} fontWeight={900} fontSize={70} fill={YILAN} text="ONLAR" opacity={0} />
      <Txt ref={sim} x={-420} y={60} fontFamily={SANS} fontWeight={900} fontSize={120} fill={YESIL} text="♥" scale={0} />
      <Txt ref={x} x={420} y={60} fontFamily={SANS} fontWeight={900} fontSize={140} fill={KIRMIZI} text="✗" scale={0} /></>);
    yield* gec(16, r);
    yield* all(pop(c1), t1().opacity(1, 0.3), chain(waitFor(0.3), all(pop(c2), t2().opacity(1, 0.3))));
    yield* until(K(16, 'Kendini') - 0.1);
    yield* all(sim().scale(1, 0.4, easeOutBack), c1().scale(1.06, 0.2).to(1, 0.2));
    yield* until(K(16, 'karşı') - 0.1);
    yield* all(x().scale(1, 0.35, easeOutBack), c2().fill('rgba(200,55,45,0.35)', 0.4));
    yield* all(c1().x(-470, 0.6, easeInOutCubic), c2().x(470, 0.6, easeInOutCubic));
  }

  // ---------- 17: ders 2 ----------
  {
    const r = yeniKok();
    const a = insan({x: -640, y: 330, s: 1.2, govde: KARTAL}), b = insan({x: 640, y: 330, s: 1.2, govde: YILAN});
    const yild = createRef<Line>(), o1 = createRef<Line>(), o2 = createRef<Line>(), bl1 = createRef<Rect>(), bl2 = createRef<Rect>(), x = createRef<Txt>();
    r().add(<>{dersBas(2, 'Ortak bir hedef bul!')}{a.node}{b.node}
      <Yildiz ref={yild} x={0} y={-80} s={120} c={ALTIN} />
      <Line ref={o1} points={[[-520, -10], [-150, -70]]} stroke={YESIL} lineWidth={12} endArrow arrowSize={26} end={0} />
      <Line ref={o2} points={[[520, -10], [150, -70]]} stroke={YESIL} lineWidth={12} endArrow arrowSize={26} end={0} />
      <Balon ref={bl1} x={-420} y={-200} metin="“Hayır!”" boy={50} />
      <Balon ref={bl2} x={420} y={-200} metin="“Asla!”" boy={50} />
      <Txt ref={x} x={0} y={-200} fontFamily={SANS} fontWeight={900} fontSize={150} fill={KIRMIZI} text="✗" scale={0} /></>);
    yild().scale(0);
    yield* gec(17, r);
    yield* until(K(17, 'Anlaşamadığın') - 0.1);
    yield* all(balonAc(bl1), chain(waitFor(0.25), balonAc(bl2)), a.kolSag(-130, 0.3), b.kolSol(130, 0.3));
    yield* until(K(17, 'tartışmak') - 0.1);
    yield* x().scale(1, 0.3, easeOutBack);
    yield* until(K(17, 'ikinizin') - 0.1);
    yield* all(bl1().opacity(0, 0.3), bl2().opacity(0, 0.3), x().opacity(0, 0.3), yild().scale(1, 0.5, easeOutBack), yild().rotation(180, 0.8));
    yield* all(o1().end(1, 0.5), o2().end(1, 0.5), a.kolSag(-70, 0.4), b.kolSol(70, 0.4), a.node.x(-560, 0.5), b.node.x(560, 0.5));
    yield* yild().scale(1.15, 0.2).to(1, 0.3);
  }

  // ---------- 18: ders 3 ----------
  {
    const r = yeniKok();
    const a = insan({x: -560, y: 330, s: 1.1, govde: KARTAL}), b = insan({x: 560, y: 330, s: 1.1, govde: YILAN}), k = insan({x: 0, y: 330, s: 0.9, govde: KOYU});
    const al = createRef<Node>(), bl = createRef<Rect>(), byt = createRef<Node>();
    r().add(<>{dersBas(3, 'Kışkırtanlara dikkat et!')}{a.node}{b.node}{alev({x: 0, y: 80, ref: al})}{k.node}
      <Balon ref={bl} x={0} y={-180} metin="“Onlar seni küçümsüyor!”" boy={46} />
      <Node ref={byt} x={-200} y={-60} scale={0}>
        <Circle size={150} stroke={ALTIN} lineWidth={14} fill={'rgba(255,255,255,0.3)'} />
        <Line points={[[52, 52], [120, 120]]} stroke={ALTIN} lineWidth={20} lineCap="round" />
      </Node></>);
    k.node.opacity(0);
    yield* gec(18, r);
    yield* all(al().scale(0.5, 0.4, easeOutBack), a.kolSag(-110, 0.3), b.kolSol(110, 0.3));
    yield titre(al, 12);
    yield* until(K(18, 'Birileri') - 0.15);
    yield* all(k.node.opacity(1, 0.3), balonAc(bl), k.kolSag(-120, 0.4), al().scale(1.1, 0.5));
    yield* until(K(18, 'körükler') - 0.15);
    yield* all(pop(byt), byt().position([-60, 40], 0.5, easeInOutCubic));
  }

  // ---------- 19: kapanış ----------
  {
    const r = yeniKok();
    const t1 = createRef<Txt>(), t2 = createRef<Txt>(), bosluk = createRef<Line>(), yild = createRef<Line>();
    r().add(<>
      <Txt ref={t1} y={-370} fontFamily={SERIF} fontWeight={700} fontSize={74} fill={MUREKKEP} text="Bizi ayıran şeyler sanıldığından küçüktür…" opacity={0} />
      <Line ref={bosluk} points={[[-260, 200], [260, 200]]} stroke={GRI} lineWidth={5} lineDash={[18, 14]} />
      <Yildiz ref={yild} x={0} y={-60} s={110} c={ALTIN} />
      <Txt ref={t2} y={-250} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={64} fill={ALTIN} text="…ve bizi birleştiren tek bir hedef yetebilir" opacity={0} /></>);
    yild().scale(0);
    const a = takim(r(), [-760, -640, -520], 330, KARTAL, 0.7), b = takim(r(), [520, 640, 760], 330, YILAN, 0.7);
    yield* gec(19, r);
    yield* t1().opacity(1, 0.5);
    yield* all(bosluk().points([[-120, 200], [120, 200]], 1.0, easeInOutCubic), ...a.map(c => c.node.x(c.node.x() + 140, 1.0)), ...b.map(c => c.node.x(c.node.x() - 140, 1.0)));
    yield* until(K(19, 've') - 0.2);
    yield* all(t2().opacity(1, 0.5), yild().scale(1, 0.6, easeOutElastic), yild().rotation(144, 0.8), bosluk().opacity(0, 0.4),
               ...a.map(c => c.kolSag(-150, 0.5)), ...b.map(c => c.kolSol(150, 0.5)));
    yield* zipla([...a, ...b], 2);
  }

  // ---------- 20: sıradaki bölüm ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), bobo = createRef<Node>(), yum = createRef<Txt>();
    const ad = insan({x: -260, y: 330, s: 1.3, govde: MOR});
    const cocuklar = [0, 1, 2].map(i => insan({x: 520 + i * 120, y: 330, s: 0.6, govde: [ALTIN, YESIL, MAVI][i]}));
    r().add(<><Txt y={-430} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="SIRADAKİ BÖLÜM" />
      <Txt ref={bas} y={-330} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text="Çocuklar izliyor…" />
      <Node ref={bobo} x={60} y={330} scale={0}>
        <Line points={[[-110, 0], [-120, -160], [-70, -250], [70, -250], [120, -160], [110, 0]]} closed radius={60} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={6} />
        <Circle y={-310} size={140} fill={BEYAZ} stroke={MUREKKEP} lineWidth={6} />
        <Circle y={-300} size={34} fill={KIRMIZI} />
        <Circle x={-25} y={-330} size={14} fill={MUREKKEP} /><Circle x={25} y={-330} size={14} fill={MUREKKEP} />
        <Line points={[[-50, -120], [50, -120]]} stroke={ALTIN} lineWidth={10} />
      </Node>
      {ad.node}{cocuklar.map(c => c.node)}
      <Txt ref={yum} x={0} y={-80} fontFamily={SANS} fontWeight={900} fontSize={90} fill={KIRMIZI} text="POW!" scale={0} rotation={-8} /></>);
    yield* gec(20, r);
    yield* pop(bobo);
    yield* until(K(20, 'yumrukladığını') - 0.2);
    yield* all(ad.kolSag(-90, 0.15), yum().scale(1, 0.2, easeOutBack), bobo().rotation(25, 0.25, easeOutCubic));
    yield* all(ad.kolSag(-25, 0.3), bobo().rotation(-10, 0.4).to(0, 0.3), yum().opacity(0, 0.4));
    yield* until(K(20, 'Sonra') - 0.1);
    const soru = createRef<Txt>();
    r().add(<Txt ref={soru} x={640} y={-110} fontFamily={SERIF} fontWeight={700} fontSize={150} fill={KIRMIZI} text="?" scale={0} />);
    yield* all(soru().scale(1, 0.4, easeOutBack), ...cocuklar.map(c => c.kolSol(60, 0.4)));
    yield* until(K(20, 'Bobo') - 0.1);
    yield* bas().opacity(0, 0.15);
    bas().text('Bobo Bebek · Bandura');
    yield* all(bas().opacity(1, 0.2), bas().scale(1.12, 0.2).to(1, 0.3), soru().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2));
    yield loop(6, () => bobo().rotation(8, 0.4).to(-8, 0.4));
    yield* until(KEL[KEL.length - 1].e + 0.5);
  }
});
