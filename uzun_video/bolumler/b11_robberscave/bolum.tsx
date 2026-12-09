// Bölüm 11 · Robbers Cave: Yaz Kampında Düşmanlık ve Barış (Muzafer Şerif, 1954) — Motion Canvas sahneleri (BirAdım kiti: ./lib)
import {makeScene2D, Txt, Rect, Circle, Line, Node} from '@motion-canvas/2d';
import {all, chain, createRef, createRefArray, createSignal, easeOutBack, easeOutCubic, easeInOutCubic, easeOutElastic,
        easeInCubic, linear, sequence, waitFor, loop, Reference} from '@motion-canvas/core';
import {KAGIT, MUREKKEP, KIRMIZI, ALTIN, YESIL, GRI, ACIK, KREM, TEN, MAVI, SERIF, SANS, K, P, KEL, until, zemin, insan, Balon, balonAc,
        Kart, Damga, damgaVur, baslikKarti, altyazi, gecis, Yildiz} from './lib';

const BEYAZ = '#FFFFFF', PEMBE = '#E1BEC8', MOR = '#6E78A0', TURUNCU = '#C8742D', AGAC = '#4F7A5C', CAM = '#CFE0EA', CELIK = '#C9CED6';
const KARTAL = '#6C8FC7', CINGIR = YESIL;   // grup renkleri
const Baslik = (p: {y?: number, metin: string, renk?: string, boy?: number, ref?: any}) =>
  <Txt ref={p.ref} y={p.y ?? -400} fontFamily={SERIF} fontWeight={700} fontSize={p.boy ?? 84} fill={p.renk ?? MUREKKEP} text={p.metin} />;
const pop = (r: any, s = 0.45) => (typeof r === 'function' ? r() : r).scale(1, s, easeOutBack);
const salla = (r: any) => r.rotation(-4, 0.12).to(4, 0.12).to(0, 0.12);
const titret = (r: any) => r.x(r.x() + 10, 0.05).to(r.x() - 10, 0.05).to(r.x() + 6, 0.05).to(r.x(), 0.05);
function dersBas(n: number, metin: string) {
  return <Node>
    <Circle x={-780} y={-370} size={110} fill={KIRMIZI} />
    <Txt x={-780} y={-366} fontFamily={SERIF} fontWeight={700} fontSize={80} fill={BEYAZ} text={String(n)} />
    <Txt x={-700} y={-370} offsetX={-1} fontFamily={SERIF} fontWeight={700} fontSize={66} fill={MUREKKEP} text={metin} />
  </Node>;
}

/** küçük kişi simgesi (scale 0 ile başlar) */
const Kisi = (p: {x: number, y: number, ref?: any, renk?: string, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 0}>
    <Circle y={-30} size={42} fill={KREM} stroke={MUREKKEP} lineWidth={3} />
    <Rect y={16} width={52} height={46} radius={12} fill={p.renk ?? MAVI} stroke={MUREKKEP} lineWidth={3} />
  </Node>;
const Cadir = (p: {x: number, y: number, c: string, ref?: any, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 1}>
    <Line points={[[-170, 120], [0, -110], [170, 120]]} closed fill={p.c} stroke={MUREKKEP} lineWidth={5} />
    <Line points={[[-40, 120], [0, 20], [40, 120]]} closed fill={MUREKKEP} />
  </Node>;
const Agac = (p: {x: number, y: number, ref?: any, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 1}>
    <Rect y={-35} width={26} height={70} fill={TURUNCU} stroke={MUREKKEP} lineWidth={3} />
    <Line points={[[-90, -50], [0, -250], [90, -50]]} closed fill={AGAC} stroke={MUREKKEP} lineWidth={4} />
    <Line points={[[-70, -130], [0, -290], [70, -130]]} closed fill={AGAC} stroke={MUREKKEP} lineWidth={4} />
  </Node>;
/** bayrak: y = direk dibi */
const Bayrak = (p: {x: number, y: number, c: string, ref?: any, yon?: number, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 1}>
    <Line points={[[0, 0], [0, -260]]} stroke={MUREKKEP} lineWidth={8} lineCap="round" />
    <Line points={[[0, -258], [150 * (p.yon ?? 1), -213], [0, -168]]} closed fill={p.c} stroke={MUREKKEP} lineWidth={4} />
  </Node>;
const Kupa = (p: {x: number, y: number, ref?: any, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 0}>
    <Circle x={-64} y={-62} size={64} stroke={ALTIN} lineWidth={13} />
    <Circle x={64} y={-62} size={64} stroke={ALTIN} lineWidth={13} />
    <Line points={[[-72, -115], [72, -115], [46, 0], [-46, 0]]} closed fill={ALTIN} stroke={MUREKKEP} lineWidth={5} radius={10} />
    <Rect y={26} width={26} height={52} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
    <Rect y={62} width={124} height={28} radius={6} fill={MUREKKEP} />
    <Yildiz x={0} y={-62} s={24} c={KREM} />
  </Node>;
const Madalya = (p: {x: number, y: number, ref?: any}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={0}>
    <Line points={[[-28, -90], [0, -24], [28, -90]]} stroke={KIRMIZI} lineWidth={16} />
    <Circle size={76} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
    <Yildiz x={0} y={0} s={22} c={KREM} />
  </Node>;
const Caki = (p: {x: number, y: number, ref?: any}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={0} rotation={-20}>
    <Line points={[[60, -14], [200, -14], [170, 16], [60, 16]]} closed fill={CELIK} stroke={MUREKKEP} lineWidth={4} />
    <Rect width={150} height={44} radius={20} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={4} />
    <Circle x={-40} size={14} fill={KREM} />
  </Node>;
/** alev: y = alt uç */
const Alev = (p: {x: number, y: number, ref?: any, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 0}>
    <Line points={[[0, -140], [50, -50], [46, -10], [0, 0], [-46, -10], [-50, -50]]} closed fill={TURUNCU} stroke={MUREKKEP} lineWidth={4} radius={18} />
    <Line points={[[0, -85], [26, -30], [0, -8], [-26, -30]]} closed fill={ALTIN} radius={10} />
  </Node>;
const Kamyon = (p: {x: number, y: number, ref?: any}) =>
  <Node ref={p.ref} x={p.x} y={p.y}>
    <Rect x={-60} y={-95} width={270} height={150} radius={6} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
    <Txt x={-60} y={-95} fontFamily={SANS} fontWeight={800} fontSize={36} fill={TURUNCU} text="YİYECEK" />
    <Rect x={135} y={-65} width={110} height={90} radius={[26, 6, 6, 6]} fill={ALTIN} stroke={MUREKKEP} lineWidth={5} />
    <Rect x={150} y={-82} width={50} height={36} fill={CAM} stroke={MUREKKEP} lineWidth={3} />
    {[-140, 10, 150].map(x => <Circle x={x} y={0} size={66} fill={MUREKKEP} />)}
  </Node>;
const Milk = (p: {x: number, y: number, ref?: any}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={0}>
    <Line points={[[14, -80], [36, -160]]} stroke={KIRMIZI} lineWidth={9} lineCap="round" />
    <Line points={[[-44, -70], [44, -70], [30, 70], [-30, 70]]} closed fill={PEMBE} stroke={MUREKKEP} lineWidth={4} />
    <Circle y={-72} size={92} fill={KREM} stroke={MUREKKEP} lineWidth={4} startAngle={180} endAngle={360} />
    <Circle y={-128} size={26} fill={KIRMIZI} />
  </Node>;
const Kibrit = (p: {x: number, y: number, ref?: any, aci?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} rotation={p.aci ?? 0}>
    <Rect width={16} height={150} radius={4} fill={'#E8C9A0'} stroke={MUREKKEP} lineWidth={3} />
    <Circle y={-78} size={30} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={3} />
  </Node>;
/** kişi grubu (Kisi) için zıplama */
const zipla = (ks: Node[], h = 12) => sequence(0.04, ...ks.map(k => k.y(k.y() - h, 0.14).to(k.y(), 0.14)));
/** insan'ı hafifçe sallayan arka plan döngüsü */
function* yasa(n: Node, kez = 10) { yield* loop(kez, () => n.rotation(2.5, 0.45).to(-2.5, 0.45)); }

export default makeScene2D(function* (view) {
  zemin(view);
  yield altyazi(view);
  const yeniKok = () => { const r = createRef<Node>(); view.add(<Node ref={r} opacity={0} />); return r; };
  let onceki: Reference<Node> | null = null;
  function* gec(p: number, r: Reference<Node>) { yield* until(P(p) - 0.3); yield* gecis(onceki, r); onceki = r; }

  // ---------- 0: kanca ----------
  {
    const r = yeniKok();
    const sen = insan({x: -1100, y: 330, s: 1.0, govde: KARTAL});
    const cadir = createRefArray<Node>(), agac = createRefArray<Node>(), yab = createRefArray<Node>(), soru = createRefArray<Txt>();
    const yildirim = createRef<Line>(), bas = createRef<Txt>(), canta = createRef<Rect>();
    r().add(<><Baslik ref={bas} metin="Bir yaz kampı…" />
      <Rect x={0} y={345} width={1920} height={16} fill={ACIK} />
      {[-560, -230].map((x, i) => <Cadir ref={cadir} x={x} y={130} c={[ALTIN, KARTAL][i]} s={0} />)}
      {[40, 150, 260].map((x, i) => <Agac ref={agac} x={x} y={345 - i * 6} s={0} />)}
      {sen.node}
      <Rect ref={canta} x={-1145} y={170} width={46} height={80} radius={12} fill={TURUNCU} stroke={MUREKKEP} lineWidth={4} />
      {[0, 1, 2, 3].map(i => <Kisi ref={yab} x={470 + i * 110} y={250 + (i % 2) * 30} renk={CINGIR} />)}
      {[0, 1, 2, 3].map(i => <Txt ref={soru} x={470 + i * 110} y={170 + (i % 2) * 30} fontFamily={SERIF} fontWeight={700} fontSize={64} fill={KIRMIZI} text="?" opacity={0} />)}
      <Line ref={yildirim} points={[[-380, -60], [-200, -140], [-90, -40], [90, -170], [200, -60], [380, -150]]} stroke={KIRMIZI} lineWidth={14} lineJoin="round" end={0} /></>);
    yield* gecis(null, r); onceki = r;
    yield* all(sen.node.x(-780, 1.2, easeOutCubic), canta().x(-825, 1.2, easeOutCubic), loop(3, () => sen.node.rotation(4, 0.2).to(-4, 0.2)));
    yield* until(K(0, 'kampına') - 0.2);
    yield* sequence(0.15, ...cadir.map(c => c.scale(0.8, 0.45, easeOutBack)));
    yield* until(K(0, 'Ormanın') - 0.1);
    yield* sequence(0.12, ...agac.map(a => a.scale(0.9, 0.45, easeOutBack)));
    yield* until(K(0, 'başka') - 0.15);
    yield* all(bas().opacity(0, 0.3), sequence(0.1, ...yab.map(k => k.scale(1.6, 0.35, easeOutBack))));
    yield* sequence(0.1, ...soru.map(s => all(s.opacity(1, 0.2), s.y(s.y() - 20, 0.3))));
    yield* until(K(0, 'nefret') - 0.15);
    yield* all(yildirim().end(1, 0.4), ...soru.map(s => s.opacity(0, 0.2)), sen.kolSag(-150, 0.3), sen.kolSol(150, 0.3),
               ...yab.map(k => k.childAs<Circle>(0).fill('#F2B8A8', 0.3)));
    yield* all(titret(r()), zipla(yab, 20));
    yield* until(K(0, 'sence') - 0.15);
    const q = createRef<Txt>();
    r().add(<Txt ref={q} x={0} y={-330} fontFamily={SERIF} fontWeight={700} fontSize={200} fill={KIRMIZI} text="?" scale={0} />);
    yield* all(q().scale(1, 0.45, easeOutBack), yildirim().opacity(0.3, 0.4), sen.kolSag(-25, 0.3), sen.kolSol(25, 0.3));
    yield* q().rotation(14, 0.2).to(-14, 0.2).to(0, 0.2);
    yield* until(K(0, 'Cevap') - 0.1);
    const cv = createRef<Txt>();
    r().add(<Txt ref={cv} x={0} y={-160} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={64} fill={MUREKKEP} text="Cevap şaşırtıcı…" opacity={0} />);
    yield* all(cv().opacity(1, 0.4), cv().y(-180, 0.4), zipla(yab, 14));
    // başlık kartı
    yield* until(K(0, 've', 1) - 0.2);
    const b = yeniKok();
    b().add(<Node />);
    yield* gecis(onceki, b); onceki = b;
    const b1 = createRef<Node>(), b2 = createRef<Node>(), c1 = createRef<Node>(), c2 = createRef<Node>();
    b().add(<><Cadir ref={c1} x={-430} y={110} c={KARTAL} s={0} /><Cadir ref={c2} x={430} y={110} c={CINGIR} s={0} />
      <Bayrak ref={b1} x={-700} y={240} c={KARTAL} s={0} /><Bayrak ref={b2} x={700} y={240} c={CINGIR} yon={-1} s={0} /></>);
    yield* all(baslikKarti(b(), 11, 'Robbers Cave Deneyi', 'Muzafer Şerif · 1954'),
               sequence(0.15, c1().scale(0.85, 0.4, easeOutBack), c2().scale(0.85, 0.4, easeOutBack), b1().scale(1, 0.4, easeOutBack), b2().scale(1, 0.4, easeOutBack)),
               chain(waitFor(0.8), all(b1().rotation(-6, 0.3).to(0, 0.3), b2().rotation(6, 0.3).to(0, 0.3))));
  }

  // ---------- 1: 1954 Oklahoma ----------
  {
    const r = yeniKok();
    const yil = createSignal(1900), say = createSignal(0);
    const yt = createRef<Txt>(), un = createRef<Txt>();
    r().add(<>
      <Txt ref={yt} y={-20} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text={() => String(Math.round(yil()))} />
      <Txt ref={un} y={180} fontFamily={SERIF} fontWeight={700} fontSize={72} fill={MUREKKEP} text="Oklahoma · Robbers Cave Eyalet Parkı" opacity={0} />
    </>);
    yield* gec(1, r);
    yield* yil(1954, 1.1, easeOutCubic);
    yield* until(K(1, 'Oklahoma') - 0.1);
    yield* all(un().opacity(1, 0.4), un().y(150, 0.4));
    yield* until(K(1, 'İzmirli') - 0.2);
    yield* all(yt().scale(0.35, 0.6, easeInOutCubic), yt().position([-680, -330], 0.6, easeInOutCubic),
               un().scale(0.5, 0.6), un().position([-470, -250], 0.6, easeInOutCubic));
    const s = insan({x: -480, y: 330, s: 1.15, govde: MUREKKEP});
    const ad = createRef<Txt>(), etk = createRef<Node>(), gz = createRef<Node>();
    r().add(<>{s.node}
      <Txt ref={ad} x={-480} y={-75} fontFamily={SERIF} fontWeight={700} fontSize={46} fill={MUREKKEP} text="Muzafer Şerif" opacity={0} />
      <Node ref={etk} x={-480} y={-140} scale={0}>
        <Rect width={250} height={62} radius={31} fill={'#FDEEE8'} stroke={KIRMIZI} lineWidth={4} />
        <Txt fontFamily={SANS} fontWeight={800} fontSize={32} fill={KIRMIZI} text="İzmir doğumlu" />
      </Node>
      <Node ref={gz} x={-480} y={-38} opacity={0}>
        <Circle x={-16} y={0} size={26} stroke={MUREKKEP} lineWidth={4} /><Circle x={16} y={0} size={26} stroke={MUREKKEP} lineWidth={4} />
      </Node></>);
    s.node.scale(0);
    yield* s.node.scale(1, 0.4, easeOutBack);
    yield* all(etk().scale(1, 0.4, easeOutBack), s.kolSag(-80, 0.4));
    yield* until(K(1, 'Muzafer') - 0.1);
    yield* all(ad().opacity(1, 0.4), gz().opacity(1, 0.3));
    // 22 çocuk
    const ks = createRefArray<Node>(), st = createRef<Txt>();
    r().add(<>{[...Array(22)].map((_, i) => <Kisi ref={ks} x={140 + (i % 6) * 115} y={-170 + Math.floor(i / 6) * 125} renk={[KARTAL, CINGIR, ALTIN, PEMBE][i % 4]} />)}
      <Txt ref={st} x={430} y={330} fontFamily={SANS} fontWeight={800} fontSize={64} fill={KIRMIZI} text={() => `${Math.round(say())} çocuk · 11-12 yaş`} opacity={0} /></>);
    yield* until(K(1, 'birbirini') - 0.1);
    yield* all(s.kolSag(-25, 0.3), sequence(0.03, ...ks.map(k => k.scale(1, 0.25, easeOutBack))));
    yield* until(K(1, 'yirmi') - 0.1);
    yield* all(st().opacity(1, 0.2), say(22, 0.9, linear), zipla(ks));
    yield* until(K(1, 'Çocuklar') - 0.1);
    const dm = createRef<Rect>();
    r().add(<Damga ref={dm} x={430} y={-310} metin="GİZLİ DENEY" boy={60} aci={-6} />);
    yield* all(damgaVur(dm), ...ks.map((k, i) => k.rotation(i % 2 ? 10 : -10, 0.3)));
    yield* until(K(1, 'bilmiyor') - 0.1);
    yield* all(...ks.map((k, i) => k.rotation(i % 2 ? -10 : 10, 0.3).to(0, 0.3)), s.kolSol(70, 0.4));
  }

  // ---------- 2: iki grup ----------
  {
    const r = yeniKok();
    const ks = createRefArray<Node>(), agac = createRefArray<Node>(), soru = createRefArray<Txt>(), dalga = createRefArray<Line>();
    const f1 = createRef<Node>(), f2 = createRef<Node>(), a1 = createRef<Txt>(), a2 = createRef<Txt>(), bas = createRef<Txt>();
    const solX = (i: number) => -800 + (i % 4) * 120, sagX = (i: number) => 440 + (i % 4) * 120, gy = (i: number) => -90 + Math.floor(i / 4) * 130;
    r().add(<><Baslik ref={bas} metin="İlk hafta: iki grup" />
      {[0, 1, 2].map(i => <Agac ref={agac} x={-70 + i * 70} y={330 - i * 4} s={0} />)}
      {[...Array(22)].map((_, i) => <Kisi ref={ks} x={-660 + (i % 11) * 132} y={i < 11 ? -40 : 100} renk={ACIK} />)}
      {[-560, 620].map(x => <Txt ref={soru} x={x} y={-250} fontFamily={SERIF} fontWeight={700} fontSize={120} fill={KIRMIZI} text="?" scale={0} />)}
      {[0, 1].map(i => <Line ref={dalga} points={[...Array(14)].map((_, j) => [-860 + j * 40, 300 + i * 30 + (j % 2 ? -12 : 12)] as [number, number])} stroke={MAVI} lineWidth={7} lineJoin="round" end={0} />)}
      <Bayrak ref={f1} x={-310} y={190} c={KARTAL} s={0} /><Bayrak ref={f2} x={930} y={190} c={CINGIR} s={0} />
      <Txt ref={a1} x={-620} y={-300} fontFamily={SERIF} fontWeight={700} fontSize={64} fill={KARTAL} text="Kartallar" opacity={0} />
      <Txt ref={a2} x={620} y={-300} fontFamily={SERIF} fontWeight={700} fontSize={64} fill={CINGIR} text="Çıngıraklılar" opacity={0} /></>);
    yield* gec(2, r);
    yield* sequence(0.02, ...ks.map(k => k.scale(1.2, 0.25, easeOutBack)));
    yield* until(K(2, 'ayrılıyor') - 0.2);
    const sol: Node[] = [], sag: Node[] = [];
    ks.forEach((k, i) => (i % 2 ? sag : sol).push(k));
    yield* all(...sol.map((k, i) => all(k.position([solX(i), gy(i)], 0.7, easeInOutCubic), k.childAs<Rect>(1).fill(KARTAL, 0.5))),
               ...sag.map((k, i) => all(k.position([sagX(i), gy(i)], 0.7, easeInOutCubic), k.childAs<Rect>(1).fill(CINGIR, 0.5))));
    yield* until(K(2, 'Öbür') - 0.1);
    yield* all(bas().opacity(0, 0.3), sequence(0.12, ...agac.map(a => a.scale(1, 0.45, easeOutBack))));
    yield* until(K(2, 'haberleri') - 0.1);
    yield* sequence(0.2, ...soru.map(s => s.scale(1, 0.4, easeOutBack)));
    yield* all(...soru.map(s => s.rotation(12, 0.2).to(-12, 0.2).to(0, 0.2)));
    yield* until(K(2, 'Yüzüyorlar') - 0.1);
    yield* all(...soru.map(s => s.opacity(0, 0.2)), ...dalga.map(d => d.end(1, 0.5)), zipla(sol, 16));
    yield loop(6, () => all(...dalga.map((d, i) => d.x(i ? -30 : 30, 0.4).to(0, 0.4))));
    yield* until(K(2, 'yürüyüşe') - 0.1);
    yield* all(...sag.map(k => k.x(k.x() - 40, 0.4).to(k.x(), 0.4)), zipla(sag, 16));
    yield* until(K(2, 'Kartallar') - 0.1);
    yield* all(a1().opacity(1, 0.3), a1().scale(1.15, 0.2).to(1, 0.2), f1().scale(1, 0.4, easeOutBack), zipla(sol, 18));
    yield* until(K(2, 'Çıngıraklılar') - 0.1);
    yield* all(a2().opacity(1, 0.3), a2().scale(1.15, 0.2).to(1, 0.2), f2().scale(1, 0.4, easeOutBack), zipla(sag, 18));
    yield* all(f1().rotation(-6, 0.3).to(0, 0.3), f2().rotation(6, 0.3).to(0, 0.3));
  }

  // ---------- 3: turnuva ----------
  {
    const r = yeniKok();
    const sol = [0, 1, 2].map(i => insan({x: -820 + i * 120, y: 330, s: 0.7, govde: KARTAL}));
    const sag = [0, 1, 2].map(i => insan({x: 580 + i * 120, y: 330, s: 0.7, govde: CINGIR}));
    const agac = createRefArray<Node>(), unl = createRefArray<Txt>(), bas = createRef<Txt>(), ik = createRefArray<Node>();
    const kupa = createRef<Node>(), md = createRefArray<Node>(), ck = createRef<Node>(), dm = createRef<Rect>();
    r().add(<>
      {[0, 1, 2].map(i => <Agac ref={agac} x={-70 + i * 70} y={330 - i * 4} />)}
      {sol.map(s => s.node)}{sag.map(s => s.node)}
      {[-570, 690].map(x => <Txt ref={unl} x={x} y={40} fontFamily={SANS} fontWeight={900} fontSize={110} fill={KIRMIZI} text="!" scale={0} />)}
      <Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={110} fill={KIRMIZI} text="TURNUVA!" scale={0} />
      <Node ref={ik} x={-480} y={-150} scale={0}>
        <Line points={[[-90, 70], [70, -70]]} stroke={TURUNCU} lineWidth={26} lineCap="round" /><Circle x={70} y={50} size={56} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
        <Txt y={130} fontFamily={SANS} fontWeight={800} fontSize={40} fill={MUREKKEP} text="Beyzbol" /></Node>
      <Node ref={ik} x={0} y={-150} scale={0}>
        <Line points={[[-120, 0], [-40, 20], [40, -20], [120, 0]]} stroke={TURUNCU} lineWidth={18} lineCap="round" radius={30} />
        <Txt y={130} fontFamily={SANS} fontWeight={800} fontSize={40} fill={MUREKKEP} text="Halat çekme" /></Node>
      <Node ref={ik} x={480} y={-150} scale={0}>
        <Rect y={10} width={170} height={100} radius={10} fill={TURUNCU} stroke={MUREKKEP} lineWidth={5} />
        <Rect y={-50} width={170} height={40} radius={[30, 30, 0, 0]} fill={ALTIN} stroke={MUREKKEP} lineWidth={5} />
        <Txt y={130} fontFamily={SANS} fontWeight={800} fontSize={40} fill={MUREKKEP} text="Hazine avı" /></Node>
      <Kupa ref={kupa} x={0} y={-90} />
      <Madalya ref={md} x={-260} y={-60} /><Madalya ref={md} x={260} y={-60} />
      <Caki ref={ck} x={0} y={130} />
      <Damga ref={dm} x={0} y={-150} metin="KAYBEDENE: HİÇBİR ŞEY" boy={64} aci={-5} /></>);
    yield* gec(3, r);
    yield* all(...sol.map(s => s.node.x(s.node.x() + 200, 0.8, easeOutCubic)), ...sag.map(s => s.node.x(s.node.x() - 200, 0.8, easeOutCubic)));
    yield* until(K(3, 'keşfediyor') - 0.15);
    yield* all(...agac.map((a, i) => all(a.rotation(i % 2 ? 80 : -80, 0.5, easeInCubic), a.opacity(0, 0.5))),
               sequence(0.1, ...unl.map(u => u.scale(1, 0.35, easeOutBack))), ...sol.map(s => s.kolSag(-120, 0.3)), ...sag.map(s => s.kolSol(120, 0.3)));
    yield* until(K(3, 'turnuva') - 0.1);
    yield* all(bas().scale(1, 0.6, easeOutElastic), ...unl.map(u => u.opacity(0, 0.3)), ...sol.map(s => s.kolSag(-25, 0.3)), ...sag.map(s => s.kolSol(25, 0.3)));
    for (const [w, i] of [['Beyzbol', 0], ['halat', 1], ['hazine', 2]] as [string, number][]) {
      yield* until(K(3, w) - 0.1);
      yield* all(pop(ik[i], 0.4), ik[i].rotation(-8, 0.15).to(0, 0.2));
    }
    yield* until(K(3, 'Kazanan') - 0.15);
    yield* all(...ik.map(n => n.opacity(0, 0.3)), bas().opacity(0, 0.3));
    yield* until(K(3, 'kupa') - 0.15);
    yield* all(kupa().scale(1.2, 0.45, easeOutBack), kupa().rotation(-8, 0.2).to(8, 0.2).to(0, 0.2));
    yield* until(K(3, 'madalyalar') - 0.1);
    yield* sequence(0.15, ...md.map(m => m.scale(1, 0.4, easeOutBack)));
    yield* until(K(3, 'çakı') - 0.1);
    yield* all(ck().scale(1, 0.4, easeOutBack), ck().rotation(10, 0.3).to(-20, 0.3), ...sol.map(s => s.kolSag(-140, 0.3)), ...sag.map(s => s.kolSol(140, 0.3)));
    yield* until(K(3, 'Kaybedene') - 0.1);
    yield* all(kupa().opacity(0.25, 0.3), ...md.map(m => m.opacity(0.25, 0.3)), ck().opacity(0.25, 0.3), damgaVur(dm));
    yield* all(...sol.map(s => s.kolSag(-25, 0.3)), ...sag.map(s => s.kolSol(25, 0.3)));
  }

  // ---------- 4: halat, bayrak, baskın ----------
  {
    const r = yeniKok();
    const sol = [0, 1, 2].map(i => insan({x: -560 + i * 130, y: 330, s: 0.8, govde: KARTAL}));
    const sag = [0, 1, 2].map(i => insan({x: 300 + i * 130, y: 330, s: 0.8, govde: CINGIR}));
    const cek = createRef<Node>(), kv = createRef<Line>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Kıvılcım çakıyor" />
      <Rect x={0} y={345} width={1920} height={16} fill={ACIK} />
      <Node ref={cek}>
        <Line points={[[-720, 210], [720, 210]]} stroke={TURUNCU} lineWidth={14} lineCap="round" />
        <Rect x={0} y={210} width={24} height={44} fill={KIRMIZI} />
        {sol.map(s => s.node)}{sag.map(s => s.node)}
      </Node>
      <Yildiz ref={kv} x={0} y={-110} s={70} c={ALTIN} /></>);
    kv().scale(0);
    yield* gec(4, r);
    yield* all(kv().scale(1, 0.35, easeOutBack), kv().rotation(180, 0.6), ...sol.map(s => all(s.kolSag(-70, 0.4), s.kolSol(-60, 0.4))),
               ...sag.map(s => all(s.kolSol(70, 0.4), s.kolSag(60, 0.4))));
    yield* all(kv().scale(0, 0.3), loop(2, () => cek().x(-40, 0.3).to(40, 0.3)));
    yield* until(K(4, 'kaybeden') - 0.1);
    yield* all(cek().x(260, 0.6, easeInCubic), ...sol.map((s, i) => chain(waitFor(i * 0.08), s.node.rotation(55, 0.4, easeInCubic))));
    // bayrak yanıyor
    yield* until(K(4, 'bayrağını') - 0.3);
    const k = yeniKok();
    const bf = createRef<Node>(), al = createRefArray<Node>(), bez = createRef<Line>();
    const kart = [0, 1].map(i => insan({x: -700 + i * 150, y: 330, s: 0.9, govde: KARTAL}));
    k().add(<><Baslik metin="Bayrak yakılıyor!" renk={KIRMIZI} />
      <Node ref={bf} x={120} y={330}>
        <Line points={[[0, 0], [0, -520]]} stroke={MUREKKEP} lineWidth={12} lineCap="round" />
        <Line ref={bez} points={[[0, -515], [330, -420], [0, -325]]} closed fill={CINGIR} stroke={MUREKKEP} lineWidth={5} />
      </Node>
      {[[200, -200], [290, -230], [120, -150]].map(([x, y]) => <Alev ref={al} x={x} y={y} />)}
      {kart.map(h => h.node)}</>);
    yield* gecis(onceki, k); onceki = k;
    yield* until(K(4, 'yakıyor') - 0.15);
    yield* all(sequence(0.15, ...al.map(a => a.scale(1, 0.35, easeOutBack))), bez().fill('#3C3634', 1.2), ...kart.map(h => h.kolSag(-150, 0.3)));
    yield loop(12, () => all(...al.map((a, i) => a.scale(i % 2 ? 1.12 : 0.9, 0.18).to(i % 2 ? 0.92 : 1.1, 0.18))));
    // baskın
    yield* until(K(4, 'yatakları') - 0.35);
    const k2 = yeniKok();
    const yatak = createRefArray<Node>(), bask = [0, 1, 2].map(i => insan({x: 1100 + i * 130, y: 330, s: 0.8, govde: CINGIR}));
    k2().add(<><Baslik metin="Gece baskını!" />
      <Rect x={-150} y={80} width={1000} height={400} fill={'#E9DDC8'} stroke={MUREKKEP} lineWidth={6} />
      <Line points={[[-680, -120], [-150, -310], [380, -120]]} closed fill={TURUNCU} stroke={MUREKKEP} lineWidth={6} />
      {[-450, -150, 150].map(x => <Node ref={yatak} x={x} y={190}>
        <Rect width={240} height={90} radius={8} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        <Rect x={-80} y={-30} width={70} height={36} radius={10} fill={MAVI} stroke={MUREKKEP} lineWidth={4} />
        <Rect x={-110} y={70} width={14} height={60} fill={MUREKKEP} /><Rect x={110} y={70} width={14} height={60} fill={MUREKKEP} />
      </Node>)}
      {bask.map(h => h.node)}</>);
    yield* gecis(onceki, k2); onceki = k2;
    yield* all(...bask.map((h, i) => h.node.x(520 + i * 130, 0.6, easeOutCubic)), loop(1, () => all(...bask.map(h => h.node.rotation(5, 0.2).to(-5, 0.2)))));
    yield* until(K(4, 'deviriyor') - 0.2);
    yield* all(sequence(0.15, ...yatak.map(y => all(y.rotation(180, 0.5, easeInOutCubic), y.y(150, 0.25).to(200, 0.25)))), ...bask.map(h => all(h.kolSol(140, 0.3), h.kolSag(-140, 0.3))));
    // artık düşman
    yield* until(K(4, 'Birkaç') - 0.25);
    const k3 = yeniKok();
    const s1 = [0, 1, 2].map(i => insan({x: -740 + i * 130, y: 330, s: 0.85, govde: KARTAL}));
    const s2 = [0, 1, 2].map(i => insan({x: 480 + i * 130, y: 330, s: 0.85, govde: CINGIR}));
    const dm = createRef<Rect>(), ku = createRef<Node>(), sim = createRefArray<Line>();
    k3().add(<>{s1.map(h => h.node)}{s2.map(h => h.node)}
      {[-1, 1].map(yon => <Line ref={sim} points={[[yon * 160, -40], [yon * 60, 0], [yon * 160, 40]]} stroke={KIRMIZI} lineWidth={10} end={0} />)}
      <Damga ref={dm} x={0} y={-300} metin="DÜŞMAN!" boy={96} aci={-6} />
      <Kupa ref={ku} x={0} y={180} /></>);
    yield* gecis(onceki, k3); onceki = k3;
    yield* all(...s1.map(h => h.node.x(h.node.x() + 120, 0.6)), ...s2.map(h => h.node.x(h.node.x() - 120, 0.6)), ...sim.map(l => l.end(1, 0.5)));
    yield* until(K(4, 'düşman') - 0.1);
    yield* all(damgaVur(dm), ...s1.map(h => h.kolSag(-130, 0.3)), ...s2.map(h => h.kolSol(130, 0.3)));
    yield* until(K(4, 'ödül') - 0.15);
    yield* all(ku().scale(1, 0.4, easeOutBack), ku().rotation(-10, 0.2).to(10, 0.2).to(0, 0.2), ...s1.map(h => h.kolSag(-25, 0.3)), ...s2.map(h => h.kolSol(25, 0.3)));
  }

  // ---------- 5: bir araya getirmek ----------
  {
    const r = yeniKok();
    const ks1 = createRefArray<Node>(), ks2 = createRefArray<Node>(), kartlar = createRefArray<Rect>(), bas = createRef<Txt>(), pt = createRefArray<Line>();
    const ar = insan({x: 0, y: 380, s: 0.85, govde: GRI});
    r().add(<><Baslik ref={bas} metin="Düşmanlık nasıl biter?" />
      {[...Array(6)].map((_, i) => <Kisi ref={ks1} x={-840 + (i % 3) * 100} y={150 + Math.floor(i / 3) * 120} renk={KARTAL} s={1.2} />)}
      {[...Array(6)].map((_, i) => <Kisi ref={ks2} x={640 + (i % 3) * 100} y={150 + Math.floor(i / 3) * 120} renk={CINGIR} s={1.2} />)}
      {ar.node}
      {[['Birlikte yemek', 'yemek'], ['Birlikte film', 'film'], ['Havai fişek', 'havai']].map(([t], i) => <Kart ref={kartlar} x={-520 + i * 520} y={-170} w={440} h={220} scale={0}>
        {i === 0 ? <Node y={-30}><Circle size={110} fill={KREM} stroke={MUREKKEP} lineWidth={5} /><Circle size={60} fill={ALTIN} /></Node>
          : i === 1 ? <Node y={-30}><Rect width={150} height={95} radius={8} fill={MUREKKEP} /><Line points={[[-20, -25], [30, 0], [-20, 25]]} closed fill={KREM} /></Node>
          : <Node y={-30}>{[...Array(8)].map((_, j) => <Line ref={pt} points={[[0, 0], [Math.cos(j * Math.PI / 4) * 60, Math.sin(j * Math.PI / 4) * 60]]} stroke={[KIRMIZI, ALTIN][j % 2]} lineWidth={8} lineCap="round" end={0} />)}</Node>}
        <Txt y={70} fontFamily={SANS} fontWeight={800} fontSize={42} fill={MUREKKEP} text={t} /></Kart>)}</>);
    ar.node.opacity(0);
    yield* gec(5, r);
    yield* all(bas().scale(1.08, 0.3).to(1, 0.3), zipla(ks1, 14), zipla(ks2, 14));
    yield* until(K(5, 'Araştırmacılar') - 0.1);
    yield* all(ar.node.opacity(1, 0.3), ar.node.y(330, 0.4, easeOutBack), ar.kolSag(-140, 0.4));
    yield* until(K(5, 'araya') - 0.15);
    yield* all(...ks1.map(k => k.x(k.x() + 380, 0.9, easeInOutCubic)), ...ks2.map(k => k.x(k.x() - 380, 0.9, easeInOutCubic)), ar.kolSag(-25, 0.3), ar.node.opacity(0, 0.5));
    for (const [w, i] of [['yemek', 0], ['film', 1], ['havai', 2]] as [string, number][]) {
      yield* until(K(5, w) - 0.1);
      yield* pop(kartlar[i], 0.4);
    }
    yield* all(...pt.map(l => l.end(1, 0.4)), zipla(ks1, 10), zipla(ks2, 10));
    yield loop(4, () => all(...pt.map(l => chain(l.start(1, 0.35), l.start(0, 0), l.end(0, 0), l.end(1, 0.35)))));
  }

  // ---------- 6: yemekhane savaşı ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), masa = createRef<Node>(), ks1 = createRefArray<Node>(), ks2 = createRefArray<Node>(), dm = createRef<Rect>(), x = createRef<Txt>();
    r().add(<><Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={100} fill={KIRMIZI} text="Tam bir felaket!" scale={0.6} opacity={0} />
      <Node ref={masa} y={200} scale={0}>
        <Rect width={900} height={40} radius={8} fill={TURUNCU} stroke={MUREKKEP} lineWidth={5} />
        <Rect x={-380} y={90} width={24} height={140} fill={MUREKKEP} /><Rect x={380} y={90} width={24} height={140} fill={MUREKKEP} />
        {[-300, -100, 100, 300].map(px => <Circle x={px} y={-34} size={70} fill={KREM} stroke={MUREKKEP} lineWidth={4} startAngle={180} endAngle={360} />)}
      </Node>
      {[...Array(6)].map((_, i) => <Kisi ref={ks1} x={-820 + (i % 2) * 110} y={20 + Math.floor(i / 2) * 120} renk={KARTAL} />)}
      {[...Array(6)].map((_, i) => <Kisi ref={ks2} x={710 + (i % 2) * 110} y={20 + Math.floor(i / 2) * 120} renk={CINGIR} />)}
      <Txt ref={x} y={-90} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text="✗" scale={0} />
      <Damga ref={dm} x={0} y={140} metin="İŞE YARAMADI" boy={80} aci={-6} /></>);
    yield* gec(6, r);
    yield* all(bas().opacity(1, 0.3), bas().scale(1, 0.6, easeOutElastic), sequence(0.04, ...[...ks1, ...ks2].map(k => k.scale(1.3, 0.25, easeOutBack))));
    yield* until(K(6, 'Yemekhane') - 0.1);
    yield* all(pop(masa), titret(bas()));
    /** yemek fırlat: soldan sağa ya da sağdan sola yay çizerek */
    function* firlat(sekil: string, solA: boolean, kez: number) {
      for (let i = 0; i < kez; i++) {
        const n = createRef<Node>();
        const x0 = solA ? -700 : 700, x1 = solA ? 600 + (i % 3) * 60 : -600 - (i % 3) * 60, y0 = 60 + (i % 3) * 90;
        r().add(<Node ref={n} x={x0} y={y0}>
          {sekil === 'ekmek' ? <Rect width={80} height={50} radius={25} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
            : sekil === 'pecete' ? <Rect width={60} height={60} fill={BEYAZ} stroke={MUREKKEP} lineWidth={3} />
            : <Circle size={60} fill={KREM} stroke={MUREKKEP} lineWidth={3} />}
        </Node>);
        yield* all(n().x(x1, 0.7, linear), n().y(y0 - 300, 0.35, easeOutCubic).to(y0, 0.35, easeInCubic), n().rotation(solA ? 360 : -360, 0.7));
        n().remove();
      }
    }
    yield* until(K(6, 'Ekmekler') - 0.15);
    yield all(firlat('ekmek', true, 5), chain(waitFor(0.3), firlat('ekmek', false, 5)));
    yield* until(K(6, 'peçeteler') - 0.15);
    yield all(firlat('pecete', false, 4), chain(waitFor(0.2), firlat('pecete', true, 4)));
    yield* until(K(6, 'patates') - 0.15);
    yield all(firlat('pure', true, 3), chain(waitFor(0.25), firlat('pure', false, 3)));
    yield* all(zipla(ks1, 20), zipla(ks2, 20));
    yield* until(K(6, 'Sadece') - 0.1);
    yield* all(bas().opacity(0, 0.3), masa().opacity(0.25, 0.4), ...[...ks1, ...ks2].map(k => k.opacity(0.35, 0.4)), x().scale(1, 0.4, easeOutBack));
    yield* until(K(6, 'azaltmaz') - 0.15);
    yield* damgaVur(dm);
  }

  // ---------- 7: su kesilir ----------
  {
    const r = yeniKok();
    const akar = createSignal(1), tank = createRef<Node>(), xx = createRef<Txt>(), bas = createRef<Txt>(), cuval = createRef<Rect>(), dm = createRef<Rect>();
    const gor = insan({x: 1100, y: 330, s: 0.85, govde: GRI});
    const s1 = [0, 1, 2].map(i => insan({x: -1100 - i * 130, y: 330, s: 0.75, govde: KARTAL}));
    const s2 = [0, 1, 2].map(i => insan({x: -1100 - i * 130, y: 330, s: 0.75, govde: CINGIR}));
    const damla = createRefArray<Circle>();
    r().add(<><Baslik ref={bas} metin="Ortak bir dert" />
      <Node ref={tank} x={0} y={0}>
        <Rect x={0} y={-180} width={340} height={210} radius={24} fill={MAVI} stroke={MUREKKEP} lineWidth={6} />
        <Txt x={0} y={-180} fontFamily={SANS} fontWeight={900} fontSize={70} fill={KREM} text="SU" />
        <Line points={[[0, -75], [0, 40], [90, 40]]} stroke={GRI} lineWidth={30} lineJoin="round" />
        <Rect x={110} y={52} width={56} height={50} radius={8} fill={GRI} stroke={MUREKKEP} lineWidth={4} />
        {[0, 1, 2].map(i => <Circle ref={damla} x={118} y={100} size={22} fill={'#6FA8DC'} opacity={() => akar()} />)}
      </Node>
      <Rect ref={cuval} x={60} y={0} width={70} height={60} radius={12} fill={'#B08A5A'} stroke={MUREKKEP} lineWidth={4} opacity={0} />
      <Txt ref={xx} x={118} y={140} fontFamily={SANS} fontWeight={900} fontSize={150} fill={KIRMIZI} text="✗" scale={0} />
      {gor.node}{s1.map(h => h.node)}{s2.map(h => h.node)}
      <Damga ref={dm} x={560} y={-300} metin="GİZLİCE" boy={52} aci={6} /></>);
    yield* gec(7, r);
    yield loop(22, () => sequence(0.15, ...damla.map(d => chain(d.y(100, 0), d.y(240, 0.45, easeInCubic)))));
    yield* until(K(7, 'kesilir') - 0.15);
    yield* all(akar(0, 0.2), xx().scale(1, 0.35, easeOutBack), titret(tank()));
    yield* until(K(7, 'Aslında') - 0.15);
    yield* all(gor.node.x(400, 0.7, easeOutCubic), gor.kolSol(80, 0.5), damgaVur(dm));
    yield* all(cuval().opacity(1, 0.2), cuval().position([30, 40], 0.5, easeInOutCubic), gor.kolSol(60, 0.3));
    yield* until(K(7, 'İki') - 0.15);
    yield* all(gor.node.x(1150, 0.6, easeInCubic), dm().opacity(0, 0.3), ...s1.map((h, i) => h.node.x(-760 + i * 120, 0.8, easeOutCubic)),
               ...s2.map((h, i) => h.node.x(-760 + i * 120, 0)));
    s2.forEach((h, i) => h.node.x(900 + i * 120));
    yield* all(...s2.map((h, i) => h.node.x(520 + i * 120, 0.6, easeOutCubic)));
    yield* until(K(7, 'susuzdur') - 0.1);
    yield* all(...[...s1, ...s2].map(h => all(h.node.rotation(6, 0.25).to(0, 0.25), h.kolSol(10, 0.3), h.kolSag(-10, 0.3))));
    yield* until(K(7, 'birlikte') - 0.15);
    yield* all(...s1.map((h, i) => all(h.node.x(-330 + i * 70, 0.6), h.kolSag(-120, 0.4))), ...s2.map((h, i) => all(h.node.x(290 + i * 70, 0.6), h.kolSol(120, 0.4))),
               cuval().opacity(0, 0.4), cuval().y(-60, 0.4));
    yield* all(xx().scale(0, 0.3), akar(1, 0.3), ...[...s1, ...s2].map(h => h.node.y(290, 0.2).to(330, 0.2)));
  }

  // ---------- 8: film parası + kamyon ----------
  {
    const r = yeniKok();
    const ekran = createRef<Node>(), fiyat = createRef<Node>(), kavanoz = createSignal(0), kv = createRef<Node>();
    r().add(<>
      <Node ref={ekran} x={0} y={-220} scale={0}>
        <Rect width={680} height={300} radius={12} fill={MUREKKEP} stroke={TURUNCU} lineWidth={10} />
        <Txt y={-30} fontFamily={SERIF} fontWeight={700} fontSize={84} fill={ALTIN} text="DEFİNE ADASI" />
        <Line points={[[-180, 80], [-100, 55], [-20, 80], [60, 55], [140, 80], [200, 60]]} stroke={MAVI} lineWidth={8} lineJoin="round" />
      </Node>
      <Node ref={fiyat} x={460} y={-330} scale={0} rotation={12}>
        <Rect width={170} height={90} radius={14} fill={'#FDEEE8'} stroke={KIRMIZI} lineWidth={5} />
        <Txt fontFamily={SANS} fontWeight={900} fontSize={54} fill={KIRMIZI} text="$15" />
      </Node>
      <Node ref={kv} x={0} y={180} scale={0}>
        <Rect y={60} offsetY={1} width={200} height={() => kavanoz() * 200} fill={ALTIN} />
        <Rect width={220} height={240} radius={[10, 10, 30, 30]} stroke={MUREKKEP} lineWidth={6} />
        <Rect y={-125} width={240} height={26} radius={8} fill={GRI} stroke={MUREKKEP} lineWidth={4} />
      </Node></>);
    const s1 = [0, 1].map(i => insan({x: -760 + i * 140, y: 330, s: 0.8, govde: KARTAL})), s2 = [0, 1].map(i => insan({x: 620 + i * 140, y: 330, s: 0.8, govde: CINGIR}));
    r().add(<>{s1.map(h => h.node)}{s2.map(h => h.node)}</>);
    yield* gec(8, r);
    yield* until(K(8, 'film') - 0.1);
    yield* all(pop(ekran), ...[...s1, ...s2].map(h => h.node.y(300, 0.2).to(330, 0.2)));
    yield* until(K(8, 'pahalıdır') - 0.15);
    yield* all(pop(fiyat, 0.4), fiyat().rotation(-12, 0.25).to(12, 0.25).to(0, 0.2));
    yield* until(K(8, 'İki') - 0.15);
    yield* pop(kv, 0.4);
    function* para(x0: number, gecikme: number) {
      yield* waitFor(gecikme);
      const n = createRef<Node>();
      r().add(<Node ref={n} x={x0} y={100}><Circle size={56} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} /><Txt fontFamily={SANS} fontWeight={900} fontSize={34} fill={MUREKKEP} text="$" /></Node>);
      yield* all(n().x(0, 0.6, easeInOutCubic), n().y(-60, 0.3, easeOutCubic).to(120, 0.3, easeInCubic));
      n().remove();
    }
    yield* all(...s1.map(h => h.kolSag(-110, 0.3)), ...s2.map(h => h.kolSol(110, 0.3)),
               ...[0, 1, 2, 3].map(i => para(-620, i * 0.2)), ...[0, 1, 2, 3].map(i => para(620, 0.1 + i * 0.2)), kavanoz(0.85, 1.3));
    yield* all(...s1.map(h => h.kolSag(-25, 0.3)), ...s2.map(h => h.kolSol(25, 0.3)), kv().scale(1.1, 0.2).to(1, 0.2));
    // kamyon
    yield* until(K(8, 'Sonra') - 0.25);
    const k = yeniKok();
    const ky = createRef<Node>(), q = createRef<Txt>(), halat = createRef<Line>(), cek = createRef<Node>();
    const ekip = [0, 1, 2, 3, 4, 5].map(i => insan({x: -900 + i * 110, y: 330, s: 0.65, govde: i % 2 ? CINGIR : KARTAL}));
    k().add(<>
      <Rect x={0} y={350} width={1920} height={24} fill={GRI} />
      {[...Array(8)].map((_, i) => <Rect x={-840 + i * 240} y={350} width={90} height={6} fill={KREM} />)}
      <Node ref={cek}>
        <Kamyon ref={ky} x={420} y={285} />
        <Line ref={halat} points={[[-280, 220], [205, 230]]} stroke={TURUNCU} lineWidth={12} lineCap="round" end={0} />
        {ekip.map(h => h.node)}
      </Node>
      <Txt ref={q} x={420} y={-160} fontFamily={SERIF} fontWeight={700} fontSize={180} fill={KIRMIZI} text="?" scale={0} /></>);
    ekip.forEach(h => h.node.opacity(0));
    yield* gecis(onceki, k); onceki = k;
    yield* until(K(8, 'kalır') - 0.15);
    yield* all(titret(ky()), ky().rotation(-3, 0.15).to(3, 0.15).to(0, 0.15));
    yield* until(K(8, 'neyle') - 0.1);
    yield* all(q().scale(1, 0.4, easeOutBack), q().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2));
    yield* until(K(8, 'Birbirlerine') - 0.1);
    yield* all(q().scale(0, 0.3), sequence(0.08, ...ekip.map(h => h.node.opacity(1, 0.2))), halat().end(1, 0.6),
               ...ekip.map(h => all(h.kolSag(-80, 0.4), h.kolSol(-70, 0.4))));
    yield* until(K(8, 'halatla') - 0.1);
    yield* all(cek().x(-200, 1.0, easeInOutCubic), ...ekip.map((h, i) => h.node.rotation(-12, 0.3)));
    yield* all(...ekip.map(h => all(h.node.rotation(0, 0.3), h.kolSag(-160, 0.3), h.kolSol(160, 0.3))));
  }

  // ---------- 9: her şey değişir ----------
  {
    const r = yeniKok();
    const b1 = createSignal(0), b2 = createSignal(0), bas = createRef<Txt>(), alt = createRef<Txt>();
    r().add(<><Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={YESIL} text="Ve her şey değişir!" scale={0.6} opacity={0} />
      <Txt ref={alt} y={-300} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={48} fill={GRI} text="Çıngıraklılar · öbür gruptan arkadaş seçimi" opacity={0} />
      <Line points={[[-560, 230], [560, 230]]} stroke={MUREKKEP} lineWidth={5} />
      <Rect x={-260} y={230} offsetY={1} width={240} height={() => b1() * 12} fill={GRI} radius={[10, 10, 0, 0]} />
      <Rect x={260} y={230} offsetY={1} width={240} height={() => b2() * 12} fill={YESIL} radius={[10, 10, 0, 0]} />
      <Txt x={-260} y={() => 190 - b1() * 12} fontFamily={SANS} fontWeight={900} fontSize={66} fill={GRI} text={() => `%${Math.round(b1())}`} opacity={() => b1() > 0.5 ? 1 : 0} />
      <Txt x={260} y={() => 190 - b2() * 12} fontFamily={SANS} fontWeight={900} fontSize={80} fill={YESIL} text={() => `%${Math.round(b2())}`} opacity={() => b2() > 0.5 ? 1 : 0} />
      <Txt x={-260} y={285} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={GRI} text="turnuvadan sonra" />
      <Txt x={260} y={285} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={YESIL} text="ortak hedeflerden sonra" /></>);
    yield* gec(9, r);
    yield* all(bas().opacity(1, 0.3), bas().scale(1, 0.6, easeOutElastic));
    yield* until(K(9, 'öbür') - 0.15);
    yield* alt().opacity(1, 0.4);
    yield* until(K(9, 'altıdan') - 0.15);
    yield* b1(6, 0.6, easeOutCubic);
    yield* until(K(9, 'otuz') - 0.15);
    yield* b2(36, 1.0, easeOutCubic);
    // otobüs
    yield* until(K(9, 'Kamp') - 0.25);
    const k = yeniKok();
    const ot = createRef<Node>(), mk = createRefArray<Node>(), b5 = createRef<Node>();
    k().add(<><Baslik metin="Eve aynı otobüsle" />
      <Rect x={0} y={150} width={1920} height={20} fill={GRI} />
      <Node ref={ot} x={-1400} y={0}>
        <Rect width={780} height={260} radius={30} fill={ALTIN} stroke={MUREKKEP} lineWidth={6} />
        {[...Array(6)].map((_, i) => <Node x={-300 + i * 110} y={-40}>
          <Rect width={90} height={90} radius={8} fill={CAM} stroke={MUREKKEP} lineWidth={4} />
          <Rect y={34} width={50} height={26} radius={8} fill={i % 2 ? CINGIR : KARTAL} />
          <Circle y={2} size={38} fill={KREM} stroke={MUREKKEP} lineWidth={3} />
        </Node>)}
        <Circle x={-240} y={130} size={90} fill={MUREKKEP} /><Circle x={240} y={130} size={90} fill={MUREKKEP} />
      </Node>
      {[...Array(6)].map((_, i) => <Milk ref={mk} x={-560 + i * 224} y={325} />)}
      <Node ref={b5} x={640} y={-230} scale={0}><Circle size={130} fill={ALTIN} stroke={MUREKKEP} lineWidth={5} /><Txt fontFamily={SANS} fontWeight={900} fontSize={60} fill={MUREKKEP} text="$5" /></Node></>);
    yield* gecis(onceki, k); onceki = k;
    yield* all(ot().x(0, 1.4, easeOutCubic), loop(4, () => ot().y(-6, 0.17).to(0, 0.17)));
    yield* until(K(9, 'Çıngıraklılar', 1) - 0.1);
    yield* all(ot().y(-80, 0.4), pop(b5));
    yield* until(K(9, 'milkshake') - 0.2);
    yield* all(b5().scale(0, 0.3), sequence(0.12, ...mk.map(m => m.scale(0.95, 0.35, easeOutBack))));
    yield* sequence(0.06, ...mk.map(m => m.rotation(-8, 0.12).to(8, 0.12).to(0, 0.12)));
  }

  // ---------- 10: Şerif'in sonucu ----------
  {
    const r = yeniKok();
    const v1 = createRef<Rect>(), v2 = createRef<Rect>(), s1 = createRef<Txt>(), s2 = createRef<Txt>(), ok1 = createRef<Line>(), ok2 = createRef<Line>();
    const hedef = createRef<Node>();
    r().add(<><Baslik metin="Şerif'in vardığı sonuç" />
      <Kart ref={v1} x={-460} y={-60} w={700} h={330} fill={'#FDEEE8'} kenar={KIRMIZI} scale={0}>
        <Kupa x={0} y={-10} s={0.8} />
        <Txt y={120} fontFamily={SANS} fontWeight={800} fontSize={44} fill={MUREKKEP} text="Kıt ödül için yarış" /></Kart>
      <Kart ref={v2} x={460} y={-60} w={700} h={330} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Node ref={hedef} y={-40}>{[150, 105, 60].map((s, i) => <Circle size={s} fill={[KREM, YESIL, KREM][i]} stroke={MUREKKEP} lineWidth={4} />)}<Circle size={22} fill={KIRMIZI} /></Node>
        <Txt y={120} fontFamily={SANS} fontWeight={800} fontSize={44} fill={MUREKKEP} text="Ortak hedef" /></Kart>
      <Line ref={ok1} points={[[-460, 120], [-460, 210]]} stroke={KIRMIZI} lineWidth={8} endArrow arrowSize={22} end={0} />
      <Line ref={ok2} points={[[460, 120], [460, 210]]} stroke={YESIL} lineWidth={8} endArrow arrowSize={22} end={0} />
      <Txt ref={s1} x={-460} y={280} fontFamily={SANS} fontWeight={900} fontSize={76} fill={KIRMIZI} text="DÜŞMANLIK" opacity={0} />
      <Txt ref={s2} x={460} y={280} fontFamily={SANS} fontWeight={900} fontSize={76} fill={YESIL} text="BARIŞ" opacity={0} /></>);
    yield* gec(10, r);
    yield* until(K(10, 'Düşmanlığı') - 0.1);
    yield* pop(v1);
    yield* until(K(10, 'ödül') - 0.1);
    yield* salla(v1());
    yield* until(K(10, 'yarışmaktı') - 0.15);
    yield* all(ok1().end(1, 0.3), chain(waitFor(0.2), all(s1().opacity(1, 0.3), s1().scale(1.15, 0.2).to(1, 0.2))));
    yield* until(K(10, 'Onu') - 0.1);
    yield* all(pop(v2), hedef().rotation(360, 0.8));
    yield* until(K(10, 'hedeflerdi') - 0.15);
    yield* all(ok2().end(1, 0.3), chain(waitFor(0.2), all(s2().opacity(1, 0.3), s2().scale(1.15, 0.2).to(1, 0.2))));
  }

  // ---------- 11: Ama dur! 1953 ----------
  {
    const r = yeniKok();
    const d = createRef<Txt>(), d2 = createRef<Txt>();
    r().add(<><Txt ref={d} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={170} fill={KIRMIZI} text="Ama dur!" scale={2} opacity={0} />
      <Txt ref={d2} y={110} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={80} fill={MUREKKEP} text="Hikâye burada bitmiyor…" opacity={0} /></>);
    yield* gec(11, r);
    yield* all(d().opacity(1, 0.15), d().scale(1, 0.35, easeOutBack), chain(waitFor(0.6), d2().opacity(1, 0.5)));
    yield* until(K(11, 'Bir') - 0.2);
    const k = yeniKok();
    const yil = createSignal(1954), yt = createRef<Txt>(), dm = createRef<Rect>(), dm2 = createRef<Rect>(), ar = insan({x: 1100, y: 330, s: 1.0, govde: GRI});
    const s1 = [0, 1, 2].map(i => insan({x: -700 + i * 130, y: 330, s: 0.75, govde: KARTAL})), s2 = [0, 1, 2].map(i => insan({x: -300 + i * 130, y: 330, s: 0.75, govde: CINGIR}));
    const bl = createRefArray<Txt>(), kalem = createRef<Rect>();
    k().add(<><Txt ref={yt} y={-380} fontFamily={SANS} fontWeight={900} fontSize={110} fill={KIRMIZI} text={() => `${Math.round(yil())} · New York`} />
      {s1.map(h => h.node)}{s2.map(h => h.node)}{ar.node}
      <Rect ref={kalem} x={1170} y={160} width={70} height={90} radius={6} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
      {[0, 1, 2, 3, 4, 5].map(i => <Txt ref={bl} x={-700 + i * 130 + (i > 2 ? 10 : 0)} y={60} fontFamily={SANS} fontWeight={900} fontSize={60} fill={KIRMIZI} text="?!" scale={0} />)}
      <Damga ref={dm} x={420} y={-190} metin="FİYASKO" boy={96} aci={-8} />
      <Damga ref={dm2} x={0} y={-60} metin="DENEY YARIDA KESİLDİ" boy={70} aci={-4} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* yil(1953, 0.6, easeOutCubic);
    yield* until(K(11, 'aynı') - 0.1);
    yield* all(...[...s1, ...s2].map(h => h.node.y(300, 0.2).to(330, 0.2)));
    yield* until(K(11, 'fiyaskoydu') - 0.2);
    yield* all(damgaVur(dm), chain(waitFor(0.2), titret(k())));
    yield* until(K(11, 'Çocuklar') - 0.1);
    yield* all(dm().opacity(0, 0.3), ...s1.map(h => h.kolSag(-70, 0.4)), ...s2.map(h => h.kolSol(70, 0.4)));
    yield* until(K(11, 'Araştırmacılardan') - 0.15);
    yield* all(ar.node.x(520, 0.6, easeOutCubic), kalem().x(590, 0.6, easeOutCubic), ...s1.map(h => h.kolSag(-25, 0.3)), ...s2.map(h => h.kolSol(25, 0.3)));
    yield* all(sequence(0.08, ...bl.map(b => b.scale(1, 0.3, easeOutBack))), ...[...s1, ...s2].map(h => h.kolSag(-120, 0.3)));
    yield* until(K(11, 'kesildi') - 0.2);
    yield* all(damgaVur(dm2), ...bl.map(b => b.opacity(0, 0.3)), ar.node.rotation(-6, 0.15).to(0, 0.15));
  }

  // ---------- 12: Gina Perry arşivleri ----------
  {
    const r = yeniKok();
    const g = insan({x: -760, y: 330, s: 1.05, govde: PEMBE});
    const ad = createRef<Txt>(), kutu = createRefArray<Node>(), byt = createRef<Node>(), tab = createRef<Node>(), sk = createRef<Txt>(), sk2 = createRef<Txt>(), sil = createRef<Line>();
    r().add(<>{g.node}
      <Txt ref={ad} x={-760} y={-30} fontFamily={SERIF} fontWeight={700} fontSize={44} fill={MUREKKEP} text="Gina Perry" opacity={0} />
      {[0, 1, 2].map(i => <Node ref={kutu} x={-420 + i * 10} y={250 - i * 110} scale={0}>
        <Rect width={260} height={110} radius={6} fill={'#C9A877'} stroke={MUREKKEP} lineWidth={5} />
        <Rect width={110} height={36} radius={4} fill={KREM} stroke={MUREKKEP} lineWidth={3} />
        <Txt fontFamily={SANS} fontWeight={800} fontSize={22} fill={MUREKKEP} text={['1953', '1954', 'NOTLAR'][i]} />
      </Node>)}
      <Node ref={byt} x={-300} y={-150} opacity={0}>
        <Circle size={150} stroke={ALTIN} lineWidth={12} fill={'rgba(255,255,255,0.35)'} />
        <Line points={[[55, 55], [125, 125]]} stroke={ALTIN} lineWidth={22} lineCap="round" />
      </Node>
      <Node ref={tab} x={360} y={-170} scale={0}>
        <Rect width={820} height={220} radius={16} fill={MUREKKEP} />
        <Txt x={-210} y={-55} fontFamily={SANS} fontWeight={800} fontSize={36} fill={KARTAL} text="KARTALLAR" />
        <Txt x={210} y={-55} fontFamily={SANS} fontWeight={800} fontSize={36} fill={CINGIR} text="ÇINGIRAKLILAR" />
        <Txt ref={sk} x={-210} y={30} fontFamily={SANS} fontWeight={900} fontSize={100} fill={KREM} text="5" />
        <Txt ref={sk2} x={-210} y={30} fontFamily={SANS} fontWeight={900} fontSize={100} fill={KIRMIZI} text="9" opacity={0} />
        <Line ref={sil} points={[[-260, 30], [-160, 30]]} stroke={KIRMIZI} lineWidth={10} end={0} />
        <Txt x={210} y={30} fontFamily={SANS} fontWeight={900} fontSize={100} fill={KREM} text="7" />
      </Node></>);
    g.node.opacity(0);
    yield* gec(12, r);
    yield* all(g.node.opacity(1, 0.3), sequence(0.12, ...kutu.map(k => k.scale(1, 0.4, easeOutBack))));
    yield* until(K(12, 'Gina') - 0.1);
    yield* all(ad().opacity(1, 0.3), g.kolSag(-80, 0.4));
    yield* until(K(12, 'arşivleri') - 0.1);
    yield* all(byt().opacity(1, 0.2), chain(byt().position([-420, 100], 0.5, easeInOutCubic), byt().position([-380, 0], 0.4, easeInOutCubic), byt().position([-430, -100], 0.4)));
    yield* until(K(12, 'turnuva') - 0.15);
    yield* all(pop(tab), byt().position([150, -120], 0.6, easeInOutCubic));
    yield* until(K(12, 'oynanmış') - 0.2);
    yield* all(sil().end(1, 0.3), sk().opacity(0.3, 0.3), chain(waitFor(0.2), all(sk2().opacity(1, 0.2), sk2().y(-10, 0).to(30, 0.3, easeOutBack))));
    yield* sk2().scale(1.2, 0.15).to(1, 0.15);
    // kibrit
    yield* until(K(12, 'yakmak') - 0.15);
    const k = yeniKok();
    const ek = insan({x: 560, y: 330, s: 1.1, govde: GRI}), co = insan({x: -300, y: 330, s: 0.75, govde: KARTAL});
    const kb = createRef<Node>(), al = createRef<Node>(), bas = createRef<Txt>(), dm = createRef<Rect>();
    k().add(<><Baslik ref={bas} metin="Kibriti kim verdi?" />
      {ek.node}{co.node}
      <Kibrit ref={kb} x={430} y={30} aci={-30} />
      <Alev ref={al} x={0} y={-60} s={0} />
      <Damga ref={dm} x={0} y={-230} metin="KENDİLİĞİNDEN DEĞİL" boy={76} aci={-5} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* until(K(12, 'kibriti') - 0.15);
    yield* all(ek.kolSol(80, 0.4), kb().position([-120, 60], 0.8, easeInOutCubic), kb().rotation(20, 0.8), co.kolSag(-80, 0.6));
    yield* until(K(12, 'vermişti') - 0.1);
    al().position([-120 + Math.sin(20 * Math.PI / 180) * 80, 60 - Math.cos(20 * Math.PI / 180) * 80]);
    yield* all(al().scale(0.6, 0.35, easeOutBack), ek.node.rotation(-4, 0.15).to(0, 0.15));
    yield loop(8, () => al().scale(0.7, 0.18).to(0.55, 0.18));
    yield* until(K(12, 'Yani') - 0.1);
    yield* all(bas().opacity(0, 0.3), damgaVur(dm));
  }

  // ---------- 13: 3 ders ----------
  {
    const r = yeniKok();
    const ders = createRef<Txt>(), yild = createRefArray<Line>();
    r().add(<><Txt y={-180} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text={'Peki bu senin hayatında\nne işe yarar?'} textAlign="center" />
      <Txt ref={ders} y={110} fontFamily={SANS} fontWeight={800} fontSize={150} fill={KIRMIZI} text="3 DERS" scale={0} />
      {[0, 1, 2].map(i => <Yildiz ref={yild} x={-260 + i * 260} y={260} s={30} c={ALTIN} />)}</>);
    yild.forEach(y => y.scale(0));
    yield* gec(13, r);
    yield* until(K(13, 'Üç') - 0.1);
    yield* all(ders().scale(1, 0.5, easeOutElastic), sequence(0.15, ...yild.map(y => all(y.scale(1, 0.4, easeOutBack), y.rotation(180, 0.6)))));
  }

  // ---------- 14: ders 1 ----------
  {
    const r = yeniKok();
    const ks1 = createRefArray<Node>(), ks2 = createRefArray<Node>(), l1 = createRef<Txt>(), l2 = createRef<Txt>(), l3 = createRef<Txt>(), kalp = createRef<Node>(), ok = createRefArray<Line>();
    const bl = createRef<Rect>();
    r().add(<>{dersBas(1, '“Biz ve onlar” tuzağını fark et!')}
      {[...Array(6)].map((_, i) => <Kisi ref={ks1} x={-700 + (i % 3) * 120} y={40 + Math.floor(i / 3) * 130} renk={KARTAL} />)}
      {[...Array(6)].map((_, i) => <Kisi ref={ks2} x={460 + (i % 3) * 120} y={40 + Math.floor(i / 3) * 130} renk={CINGIR} />)}
      <Txt ref={l1} x={-580} y={300} fontFamily={SANS} fontWeight={900} fontSize={80} fill={KARTAL} text="BİZ" opacity={0} />
      <Txt ref={l2} x={580} y={300} fontFamily={SANS} fontWeight={900} fontSize={80} fill={CINGIR} text="ONLAR" opacity={0} />
      <Txt ref={l3} x={580} y={300} fontFamily={SANS} fontWeight={900} fontSize={80} fill={ALTIN} text="RAKİP" opacity={0} />
      <Node ref={kalp} x={-580} y={-130} scale={0}>
        <Circle x={-30} y={-10} size={80} fill={KIRMIZI} /><Circle x={30} y={-10} size={80} fill={KIRMIZI} />
        <Line points={[[-68, 8], [0, 80], [68, 8]]} closed fill={KIRMIZI} />
      </Node>
      {[0, 1, 2].map(i => <Line ref={ok} points={[[460 + i * 120, -150], [460 + i * 120, -60]]} stroke={KIRMIZI} lineWidth={10} endArrow arrowSize={22} end={0} />)}
      <Balon ref={bl} x={0} y={-190} metin={'“Gerçekten kötüler mi,\nyoksa sadece rakip mi?”'} boy={46} /></>);
    yield* gec(14, r);
    yield* all(sequence(0.04, ...[...ks1, ...ks2].map(k => k.scale(1.2, 0.25, easeOutBack))), l1().opacity(1, 0.4), chain(waitFor(0.2), l2().opacity(1, 0.4)));
    yield* until(K(14, 'gruba') - 0.1);
    yield* all(pop(kalp), zipla(ks1, 16));
    yield* until(K(14, 'küçümsemeye') - 0.15);
    yield* all(...ok.map(o => o.end(1, 0.35)), ...ks2.map(k => k.scale(0.8, 0.4)), kalp().scale(0.7, 0.3));
    yield* until(K(14, 'Kendine') - 0.1);
    yield* balonAc(bl);
    yield* until(K(14, 'rakip') - 0.15);
    yield* all(l2().opacity(0, 0.3), l3().opacity(1, 0.3), l3().scale(1.2, 0.2).to(1, 0.2), ...ok.map(o => o.opacity(0, 0.3)), ...ks2.map(k => k.scale(1.2, 0.4, easeOutBack)));
  }

  // ---------- 15: ders 2 ----------
  {
    const r = yeniKok();
    const a = insan({x: -260, y: 330, s: 1.1, govde: KARTAL}), b = insan({x: 260, y: 330, s: 1.1, govde: CINGIR});
    const bank = createRef<Rect>(), x = createRef<Txt>(), hedef = createRef<Node>(), p1 = createRef<Rect>(), p2 = createRef<Rect>(), oz = createRef<Txt>(), kus = createRefArray<Line>();
    r().add(<>{dersBas(2, 'Ortak bir hedef bul!')}
      <Rect ref={bank} x={0} y={260} width={0} height={30} radius={8} fill={TURUNCU} stroke={MUREKKEP} lineWidth={4} />
      {a.node}{b.node}
      {[-1, 1].map(yon => <Line ref={kus} points={[[yon * 160, -150], [yon * 220, -200], [yon * 180, -230], [yon * 240, -280]]} stroke={MUREKKEP} lineWidth={6} end={0} />)}
      <Txt ref={x} x={0} y={-130} fontFamily={SANS} fontWeight={900} fontSize={160} fill={KIRMIZI} text="✗" scale={0} />
      <Node ref={hedef} x={0} y={-160} scale={0}>{[220, 160, 100].map((s, i) => <Circle size={s} fill={[KREM, YESIL, KREM][i]} stroke={MUREKKEP} lineWidth={5} />)}<Circle size={36} fill={KIRMIZI} /></Node>
      <Rect ref={p1} x={-700} y={-80} width={160} height={160} radius={14} fill={KARTAL} stroke={MUREKKEP} lineWidth={5} opacity={0} />
      <Rect ref={p2} x={700} y={-80} width={160} height={160} radius={14} fill={CINGIR} stroke={MUREKKEP} lineWidth={5} opacity={0} />
      <Txt ref={oz} x={620} y={-200} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={56} fill={GRI} text="özür × 100" opacity={0} /></>);
    a.node.scale.x(-1);
    yield* gec(15, r);
    yield* all(...kus.map(k => k.end(1, 0.5)), a.node.x(-420, 0.6), b.node.x(420, 0.6));
    yield* until(K(15, 'yan') - 0.15);
    yield* all(bank().width(700, 0.5, easeOutCubic), a.node.x(-130, 0.6, easeInOutCubic), b.node.x(130, 0.6, easeInOutCubic));
    yield* until(K(15, 'çözemezsin') - 0.15);
    yield* all(x().scale(1, 0.35, easeOutBack), ...kus.map(k => k.opacity(0.4, 0.3)));
    yield* until(K(15, 'ortak') - 0.15);
    yield* all(x().scale(0, 0.3), ...kus.map(k => k.opacity(0, 0.3)), pop(hedef), a.kolSag(-150, 0.4), b.kolSol(150, 0.4), a.node.scale.x(1, 0.3));
    yield* hedef().rotation(360, 0.7);
    yield* until(K(15, 'Birlikte') - 0.1);
    yield* all(hedef().y(-260, 0.4), hedef().scale(0.7, 0.4), p1().opacity(1, 0.2), p2().opacity(1, 0.2), p1().x(-80, 0.7, easeInOutCubic), p2().x(80, 0.7, easeInOutCubic));
    yield* all(p1().scale(1.08, 0.15).to(1, 0.15), p2().scale(1.08, 0.15).to(1, 0.15));
    yield* until(K(15, 'özürden') - 0.15);
    yield* all(oz().opacity(1, 0.3), oz().y(-180, 0.3));
    yield* all(oz().opacity(0.3, 0.5), oz().scale(0.8, 0.5), a.kolSag(-25, 0.4), b.kolSol(25, 0.4));
  }

  // ---------- 16: ders 3 ----------
  {
    const r = yeniKok();
    const a = insan({x: -200, y: 330, s: 1.2, govde: KARTAL});
    const al = createRef<Node>(), bl = createRef<Rect>(), sp = createSignal(0), gz = insan({x: 700, y: 330, s: 1.0, govde: MUREKKEP}), kb = createRef<Node>();
    r().add(<>{dersBas(3, 'Seni kışkırtanı sorgula!')}
      <Circle x={700} y={160} size={() => sp() * 520} fill={'rgba(214,158,52,0.28)'} />
      {a.node}{gz.node}
      <Alev ref={al} x={-200} y={-30} />
      <Kibrit ref={kb} x={590} y={90} aci={-40} />
      <Balon ref={bl} x={-200} y={-235} metin="“Bu ateşi kim yaktı?”" boy={52} /></>);
    gz.node.opacity(0.15); kb().opacity(0.15);
    yield* gec(16, r);
    yield* all(al().scale(0.8, 0.4, easeOutBack), a.kolSag(-140, 0.4), a.kolSol(140, 0.4));
    yield loop(20, () => al().scale(0.9, 0.2).to(0.75, 0.2));
    yield* until(K(16, 'öfkelendiğinde') - 0.15);
    yield* all(titret(a.node), a.node.rotation(4, 0.1).to(-4, 0.1).to(0, 0.1));
    yield* until(K(16, 'Bu') - 0.15);
    yield* all(balonAc(bl), a.kolSag(-25, 0.3), a.kolSol(25, 0.3));
    yield* until(K(16, 'Robbers') - 0.1);
    yield* all(sp(1, 0.6, easeOutCubic), gz.node.opacity(1, 0.5), kb().opacity(1, 0.5), gz.kolSol(70, 0.5));
    yield* until(K(16, 'uzatır') - 0.15);
    yield* all(kb().x(480, 0.5, easeInOutCubic), gz.kolSol(90, 0.5), bl().scale(1.06, 0.2).to(1, 0.2));
  }

  // ---------- 17: kapanış dersi ----------
  {
    const r = yeniKok();
    const t1 = createRef<Txt>(), t2 = createRef<Txt>(), ku = createRef<Node>(), hedef = createRef<Node>();
    const a = insan({x: -260, y: 330, s: 1.0, govde: KARTAL}), b = insan({x: 260, y: 330, s: 1.0, govde: CINGIR});
    r().add(<>
      {[...Array(8)].map((_, i) => <Yildiz x={[-820, -600, 600, 820][i % 4]} y={i < 4 ? -120 : 240} s={30} c={i % 3 ? ALTIN : YESIL} />)}
      <Txt ref={t1} y={-410} fontFamily={SERIF} fontWeight={700} fontSize={76} fill={MUREKKEP} text="Düşman olmak için bir yarış yeter…" opacity={0} />
      <Kupa ref={ku} x={0} y={-90} s={0} />
      <Node ref={hedef} x={0} y={-60} scale={0}>{[240, 175, 110].map((s, i) => <Circle size={s} fill={[KREM, YESIL, KREM][i]} stroke={MUREKKEP} lineWidth={5} />)}<Circle size={44} fill={KIRMIZI} /></Node>
      {a.node}{b.node}
      <Txt ref={t2} y={-300} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={68} fill={YESIL} text="…dost olmak için ise ortak bir hedef." opacity={0} /></>);
    yield* gec(17, r);
    yield* all(t1().opacity(1, 0.5), ku().scale(1.2, 0.5, easeOutBack), a.node.x(-460, 0.6), b.node.x(460, 0.6), a.kolSag(-120, 0.4), b.kolSol(120, 0.4));
    yield* salla(ku());
    yield* until(K(17, 'dost') - 0.2);
    yield* all(t1().opacity(0.35, 0.4), ku().scale(0, 0.4), pop(hedef, 0.5), t2().opacity(1, 0.5),
               a.node.x(-90, 0.8, easeInOutCubic), b.node.x(90, 0.8, easeInOutCubic), a.kolSag(-60, 0.6), b.kolSol(60, 0.6));
    yield* all(hedef().rotation(360, 1.0), a.node.y(300, 0.25).to(330, 0.25), b.node.y(300, 0.25).to(330, 0.25));
  }

  // ---------- 18: sıradaki bölüm ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), bobo = createRef<Node>(), soru = createRef<Txt>();
    const cocuk = insan({x: -420, y: 330, s: 0.75, govde: ALTIN}), yet = insan({x: -1150, y: 330, s: 1.15, govde: MOR});
    r().add(<><Txt y={-430} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="SIRADAKİ BÖLÜM" />
      <Txt ref={bas} y={-330} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text="Bir oyuncak bebek…" />
      <Rect x={0} y={345} width={1920} height={16} fill={ACIK} />
      <Node ref={bobo} x={150} y={340} scale={0}>
        <Circle y={-130} size={260} fill={KIRMIZI} stroke={MUREKKEP} lineWidth={6} />
        <Circle y={-310} size={150} fill={KREM} stroke={MUREKKEP} lineWidth={6} />
        <Circle x={-28} y={-320} size={16} fill={MUREKKEP} /><Circle x={28} y={-320} size={16} fill={MUREKKEP} />
        <Circle y={-292} size={34} fill={KIRMIZI} />
      </Node>
      {cocuk.node}{yet.node}
      <Txt ref={soru} x={600} y={-150} fontFamily={SERIF} fontWeight={700} fontSize={160} fill={KIRMIZI} text="?" scale={0} /></>);
    cocuk.node.opacity(0);
    yield* gec(18, r);
    yield* all(bobo().scale(1, 0.5, easeOutBack), cocuk.node.opacity(1, 0.4));
    yield* until(K(18, 'yumruklamayı') - 0.15);
    for (let i = 0; i < 2; i++) yield* all(cocuk.kolSag(-95, 0.12).to(-25, 0.25), chain(waitFor(0.08), bobo().rotation(25, 0.2).to(-12, 0.3).to(0, 0.25)));
    yield* until(K(18, 'kimden') - 0.15);
    yield* all(yet.node.x(-700, 0.6, easeOutCubic), soru().scale(1, 0.4, easeOutBack));
    yield* all(yet.kolSag(-95, 0.15).to(-25, 0.3), chain(waitFor(0.1), bobo().rotation(35, 0.2).to(-15, 0.3).to(0, 0.3)), soru().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2));
    yield* until(K(18, 'Bobo') - 0.1);
    yield* bas().opacity(0, 0.15);
    bas().text('Bobo Bebek · Bandura');
    yield* all(bas().opacity(1, 0.2), bas().scale(1.12, 0.2).to(1, 0.3), soru().opacity(0, 0.3));
    yield loop(10, () => bobo().rotation(10, 0.3).to(-10, 0.3));
    yield loop(10, () => all(cocuk.node.y(310, 0.25).to(330, 0.25)));
    yield* until(KEL[KEL.length - 1].e + 0.5);
  }
});
