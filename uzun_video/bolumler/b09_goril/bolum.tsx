// Bölüm 9 · Görünmez Goril (Seçici Dikkat) — Motion Canvas sahneleri (BirAdım kiti: ./lib)
import {makeScene2D, Txt, Rect, Circle, Line, Node} from '@motion-canvas/2d';
import {all, chain, createRef, createRefArray, createSignal, easeOutBack, easeOutCubic, easeInOutCubic, easeOutElastic,
        linear, sequence, waitFor, loop, Reference, SimpleSignal} from '@motion-canvas/core';
import {KAGIT, MUREKKEP, KIRMIZI, ALTIN, YESIL, GRI, ACIK, KREM, TEN, SERIF, SANS, K, P, until, zemin, insan, Balon, balonAc,
        Kart, Damga, damgaVur, baslikKarti, altyazi, gecis, Yildiz} from './lib';

const BEYAZ = '#FFFFFF', SIYAH = '#3C3634', GK = '#463C37', GA = '#968278', MAVI = '#A0AFCD', TARAMA = '#2E3440';
const Baslik = (p: {y?: number, metin: string, renk?: string, boy?: number, ref?: any}) =>
  <Txt ref={p.ref} y={p.y ?? -400} fontFamily={SERIF} fontWeight={700} fontSize={p.boy ?? 84} fill={p.renk ?? MUREKKEP} text={p.metin} />;
const pop = (r: any, s = 0.45) => (typeof r === 'function' ? r() : r).scale(1, s, easeOutBack);
function dersBas(n: number, metin: string) {
  return <Node>
    <Circle x={-780} y={-370} size={110} fill={KIRMIZI} />
    <Txt x={-780} y={-366} fontFamily={SERIF} fontWeight={700} fontSize={80} fill={BEYAZ} text={String(n)} />
    <Txt x={-700} y={-370} offsetX={-1} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={MUREKKEP} text={metin} />
  </Node>;
}

/** Goril: y = ayak tabanı. kolSol/kolSag: 0 = aşağı, negatif = göğse doğru */
function goril(o: {x?: number, y?: number, s?: number, opacity?: number}) {
  const kolSol = createSignal(15), kolSag = createSignal(15), L = 150;
  const n = createRef<Node>();
  const node = <Node ref={n} x={o.x ?? 0} y={o.y ?? 0} scale={o.s ?? 1} opacity={o.opacity ?? 1}>
    <Line points={[[-38, -100], [-50, 0]]} stroke={GK} lineWidth={44} lineCap="round" />
    <Line points={[[38, -100], [50, 0]]} stroke={GK} lineWidth={44} lineCap="round" />
    <Circle y={-185} size={210} fill={GK} />
    <Circle y={-165} size={110} fill={GA} />
    <Line points={() => [[-82, -245], [-82 - Math.sin(kolSol() * Math.PI / 180) * L, -245 + Math.cos(kolSol() * Math.PI / 180) * L]] as any}
          stroke={GK} lineWidth={40} lineCap="round" />
    <Line points={() => [[82, -245], [82 + Math.sin(kolSag() * Math.PI / 180) * L, -245 + Math.cos(kolSag() * Math.PI / 180) * L]] as any}
          stroke={GK} lineWidth={40} lineCap="round" />
    <Circle y={-325} size={130} fill={GK} />
    <Circle y={-312} size={76} fill={GA} />
    <Circle x={-15} y={-330} size={14} fill={MUREKKEP} />
    <Circle x={15} y={-330} size={14} fill={MUREKKEP} />
  </Node>;
  return {node, n, kolSol, kolSag};
}
/** göğüs yumruklama */
const yumrukla = (g: ReturnType<typeof goril>, kez = 3) =>
  loop(kez, () => chain(all(g.kolSol(-70, 0.14), g.kolSag(15, 0.14)), all(g.kolSol(15, 0.14), g.kolSag(-70, 0.14))));
/** yürüyüş: x'e git, gövde sallanır */
const yuru = (g: ReturnType<typeof goril>, x: number, sure: number) =>
  all(g.n().x(x, sure, linear), loop(Math.max(1, Math.round(sure / 0.5)), () => g.n().rotation(4, 0.25).to(-4, 0.25)));

/** Basketbol sahası: 3 beyaz + 3 siyah oyuncu, iki top. Pas sayacı isteğe bağlı. */
function saha(parent: Node, o: {s?: number, y?: number, sayac?: SimpleSignal<number>} = {}) {
  const s = o.s ?? 0.85, Y = o.y ?? 330;
  const xs = [-690, -430, -170, 170, 430, 690];
  const oyuncular = xs.map((x, i) => insan({x, y: Y, s, govde: i % 2 === 0 ? BEYAZ : SIYAH}));
  oyuncular.forEach(o => parent.add(o.node));
  const beyazlar = [0, 2, 4].map(i => xs[i]), siyahlar = [1, 3, 5].map(i => xs[i]);
  const elY = Y - 165 * s;
  const t1 = createRef<Circle>(), t2 = createRef<Circle>();
  parent.add(<><Circle ref={t1} x={beyazlar[0]} y={elY} size={46} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
    <Circle ref={t2} x={siyahlar[2]} y={elY + 20} size={46} fill={'#C8742D'} stroke={MUREKKEP} lineWidth={4} /></>);
  const sira = [1, 2, 0, 2, 1, 0];
  /** n pas: beyaz top dolaşır, siyah top da kendi takımında */
  function* pasla(n: number, sure = 0.55) {
    for (let k = 0; k < n; k++) {
      const hb = beyazlar[sira[k % 6]], hs = siyahlar[sira[(k + 3) % 6]];
      const ob = oyuncular[[0, 2, 4][sira[k % 6]]];
      yield* all(t1().position([hb, elY], sure, easeInOutCubic), t2().position([hs, elY + 20], sure, easeInOutCubic),
                 chain(waitFor(sure * 0.7), ob.kolSag(-80, 0.12), ob.kolSag(-25, 0.15)),
                 o.sayac ? chain(waitFor(sure), o.sayac(o.sayac() + 1, 0.01)) : waitFor(0));
    }
  }
  return {oyuncular, t1, t2, pasla};
}

/** göz simgesi: kapak (0 = açık, 1 = kapalı) */
function goz(o: {x: number, y: number, s?: number, ref: Reference<Node>, kapak: SimpleSignal<number>}) {
  return <Node ref={o.ref} x={o.x} y={o.y} scale={o.s ?? 1}>
    <Line points={[[-150, 0], [-75, -70], [0, -90], [75, -70], [150, 0], [75, 70], [0, 90], [-75, 70]]} closed radius={70} fill={KREM} stroke={MUREKKEP} lineWidth={8} />
    <Circle size={110} fill={'#6E5A4B'} stroke={MUREKKEP} lineWidth={6} />
    <Circle size={50} fill={MUREKKEP} />
    <Circle x={18} y={-18} size={18} fill={BEYAZ} />
    <Rect y={() => -95 + o.kapak() * 0} width={320} height={() => o.kapak() * 190} offsetY={-1} fill={TEN} stroke={MUREKKEP} lineWidth={() => o.kapak() > 0.02 ? 8 : 0} radius={60} />
  </Node>;
}

export default makeScene2D(function* (view) {
  zemin(view);
  yield altyazi(view);
  const yeniKok = () => { const r = createRef<Node>(); view.add(<Node ref={r} opacity={0} />); return r; };
  let onceki: Reference<Node> | null = null;
  function* gec(p: number, r: Reference<Node>) { yield* until(P(p) - 0.3); yield* gecis(onceki, r); onceki = r; }

  // ---------- 0: kanca ----------
  {
    const r = yeniKok();
    const sayac = createSignal(0);
    const bas = createRef<Txt>(), st = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Pasları say!" />
      <Rect x={0} y={-290} width={330} height={84} radius={18} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
      <Txt ref={st} y={-288} fontFamily={SANS} fontWeight={800} fontSize={52} fill={KIRMIZI} text={() => `PAS: ${Math.round(sayac())}`} /></>);
    const s = saha(r(), {sayac});
    const g = goril({x: 1150, y: 330, s: 0.95});
    r().add(g.node);
    yield* gecis(null, r); onceki = r;
    yield s.pasla(14, 0.55);
    yield* until(K(0, 'goril') - 0.9);
    yield* yuru(g, 0, 1.6);
    yield* all(yumrukla(g, 2), st().scale(1.1, 0.2).to(1, 0.2));
    yield* yuru(g, -1200, 1.4);
    // görür müsün?
    yield* until(K(0, 'Sence') - 0.2);
    const k = yeniKok();
    const gz = createRef<Node>(), kapak = createSignal(0), soru = createRef<Txt>(), dm = createRef<Rect>();
    k().add(<><Baslik metin="Sence onu görür müsün?" />
      {goz({x: 0, y: 20, s: 1.5, ref: gz, kapak})}
      <Txt ref={soru} x={420} y={-120} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={KIRMIZI} text="?" scale={0} />
      <Damga ref={dm} x={0} y={250} metin="EMİN OLMA…" boy={70} aci={-5} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* soru().scale(1, 0.6, easeOutElastic);
    yield* until(K(0, 'Elbette') - 0.1);
    yield* all(gz().scale(1.7, 0.4, easeOutBack), soru().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2));
    yield* until(K(0, 'Emin') - 0.1);
    yield* all(kapak(1, 0.35, easeInOutCubic), damgaVur(dm));
    yield* kapak(0.4, 0.3);
    // başlık kartı
    yield* until(K(0, 've', 0) - 0.2);
    const b = yeniKok();
    b().add(<Node />);
    yield* gecis(onceki, b); onceki = b;
    const g2 = goril({x: 0, y: 300, s: 0.8});
    const a1 = insan({x: -520, y: 300, s: 0.85, govde: BEYAZ}), a2 = insan({x: 520, y: 300, s: 0.85, govde: SIYAH});
    const top = createRef<Circle>();
    b().add(<>{a1.node}{a2.node}{g2.node}<Circle ref={top} x={-520} y={150} size={44} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} /></>);
    yield* all(baslikKarti(b(), 9, 'Görünmez Goril', 'Daniel Simons & Christopher Chabris · 1999'),
               yumrukla(g2, 3), chain(top().position([520, 150], 0.7, easeInOutCubic), top().position([-520, 150], 0.7, easeInOutCubic)));
  }

  // ---------- 1: 1999 Harvard ----------
  {
    const r = yeniKok();
    const yil = createSignal(1900);
    const yt = createRef<Txt>(), hv = createRef<Txt>();
    r().add(<>
      <Txt ref={yt} y={-20} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text={() => String(Math.round(yil()))} />
      <Txt ref={hv} y={180} fontFamily={SERIF} fontWeight={700} fontSize={84} fill={MUREKKEP} text="Harvard Üniversitesi" opacity={0} />
    </>);
    yield* gec(1, r);
    yield* yil(1999, 1.2, easeOutCubic);
    yield* until(K(1, 'Harvard') - 0.1);
    yield* all(hv().opacity(1, 0.4), hv().y(150, 0.4));
    yield* until(K(1, 'Psikologlar') - 0.2);
    yield* all(yt().scale(0.35, 0.6, easeInOutCubic), yt().position([-680, -330], 0.6, easeInOutCubic),
               hv().scale(0.6, 0.6), hv().position([-560, -250], 0.6, easeInOutCubic));
    const d = insan({x: -560, y: 330, s: 1.1, govde: BEYAZ}), c = insan({x: -220, y: 330, s: 1.1, govde: BEYAZ});
    const ad1 = createRef<Txt>(), ad2 = createRef<Txt>();
    r().add(<>{d.node}{c.node}
      <Txt ref={ad1} x={-560} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text="Daniel Simons" opacity={0} />
      <Txt ref={ad2} x={-220} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text="Christopher Chabris" opacity={0} /></>);
    yield* until(K(1, 'Daniel') - 0.1);
    yield* all(ad1().opacity(1, 0.4), d.kolSag(-75, 0.5));
    yield* until(K(1, 'Christopher') - 0.1);
    yield* all(ad2().opacity(1, 0.4), c.kolSol(75, 0.5));
    // kamera
    yield* until(K(1, 'kısa') - 0.2);
    const kam = createRef<Node>(), kayit = createRef<Circle>();
    r().add(<Node ref={kam} x={420} y={20} scale={0}>
      <Rect width={340} height={220} radius={24} fill={SIYAH} stroke={MUREKKEP} lineWidth={6} />
      <Line points={[[170, -40], [290, -100], [290, 100], [170, 40]]} closed fill={SIYAH} stroke={MUREKKEP} lineWidth={6} />
      <Circle x={-70} y={-170} size={130} fill={SIYAH} stroke={MUREKKEP} lineWidth={6} />
      <Circle x={70} y={-170} size={130} fill={SIYAH} stroke={MUREKKEP} lineWidth={6} />
      <Circle size={120} fill={'#5A6478'} stroke={KREM} lineWidth={8} />
      <Circle ref={kayit} x={-130} y={-70} size={30} fill={KIRMIZI} />
    </Node>);
    yield* kam().scale(1, 0.5, easeOutBack);
    yield loop(8, () => kayit().opacity(0.1, 0.35).to(1, 0.35));
    yield* until(K(1, 'psikoloji') - 0.2);
    const yild = createRefArray<Line>(), et = createRef<Txt>();
    r().add(<><Txt ref={et} x={420} y={260} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={50} fill={KIRMIZI} text="en ünlü videolardan biri" opacity={0} />
      {[0, 1, 2, 3, 4].map(i => <Yildiz ref={yild} x={180 + i * 120} y={-330} s={34} c={ALTIN} />)}</>);
    yild.forEach(y => y.scale(0));
    yield* all(et().opacity(1, 0.4), sequence(0.15, ...yild.map(y => all(y.scale(1, 0.4, easeOutBack), y.rotation(180, 0.6)))));
  }

  // ---------- 2: düzenek ----------
  {
    const r = yeniKok();
    const sayac = createSignal(0);
    r().add(<Baslik metin="Düzenek çok basit" />);
    const s = saha(r(), {sayac});
    s.oyuncular.forEach(o => o.node.scale(0));
    s.t1().scale(0); s.t2().scale(0);
    const e1 = createRef<Txt>(), e2 = createRef<Txt>(), gorev = createRef<Rect>();
    r().add(<><Txt ref={e1} x={-430} y={-250} fontFamily={SANS} fontWeight={800} fontSize={48} fill={MUREKKEP} text="3 beyaz tişört" opacity={0} />
      <Txt ref={e2} x={430} y={-250} fontFamily={SANS} fontWeight={800} fontSize={48} fill={GRI} text="3 siyah tişört" opacity={0} />
      <Kart ref={gorev} x={0} y={-250} w={980} h={130} fill={'#FFF4DC'} kenar={KIRMIZI} scale={0}>
        <Txt fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={50} fill={MUREKKEP} text={() => `“Beyazların pas sayısını say!”   ${Math.round(sayac())}`} />
      </Kart></>);
    yield* gec(2, r);
    yield* until(K(2, 'Üç') - 0.1);
    yield* all(e1().opacity(1, 0.3), sequence(0.2, ...[0, 2, 4].map(i => s.oyuncular[i].node.scale(1, 0.4, easeOutBack))));
    yield* until(K(2, 'üç') - 0.1);
    yield* all(e2().opacity(1, 0.3), sequence(0.2, ...[1, 3, 5].map(i => s.oyuncular[i].node.scale(1, 0.4, easeOutBack))));
    yield* until(K(2, 'Herkes') - 0.1);
    yield* all(s.t1().scale(1, 0.3, easeOutBack), s.t2().scale(1, 0.3, easeOutBack));
    yield s.pasla(9, 0.55);
    yield* until(K(2, 'İzleyiciye') - 0.1);
    yield* all(e1().opacity(0, 0.3), e2().opacity(0, 0.3));
    yield* until(K(2, '"Beyazların') - 0.1);
    yield* pop(gorev);
  }

  // ---------- 3: goril geçiyor ----------
  {
    const r = yeniKok();
    const sayac = createSignal(0);
    const bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Videonun ortasında…" />
      <Txt y={-290} fontFamily={SANS} fontWeight={800} fontSize={48} fill={KIRMIZI} text={() => `PAS: ${Math.round(sayac())}`} /></>);
    const s = saha(r(), {sayac});
    const g = goril({x: 1150, y: 330, s: 1.0});
    r().add(g.node);
    yield* gec(3, r);
    yield s.pasla(19, 0.6);
    yield* until(K(3, 'Goril') - 0.1);
    yield* yuru(g, 0, K(3, 'Tam') - K(3, 'Goril'));
    yield* until(K(3, 'kameraya') - 0.1);
    yield* g.n().scale(1.15, 0.4, easeOutBack);
    const bum = createRef<Txt>();
    r().add(<Txt ref={bum} x={0} y={-120} fontFamily={SANS} fontWeight={900} fontSize={110} fill={KIRMIZI} text="BUM! BUM!" scale={0} rotation={-6} />);
    yield* until(K(3, 'göğsünü') - 0.1);
    yield* all(yumrukla(g, 4), bum().scale(1, 0.3, easeOutBack), chain(waitFor(0.4), r().x(10, 0.05).to(-10, 0.05).to(6, 0.05).to(0, 0.05)));
    yield* until(K(3, 'Sonra') - 0.1);
    yield* all(bum().opacity(0, 0.3), g.n().scale(1, 0.3), yuru(g, -1200, K(3, 'gidiyor') + 0.6 - K(3, 'Sonra')));
  }

  // ---------- 4: dokuz saniye ----------
  {
    const r = yeniKok();
    const sn = createSignal(0);
    const ibre = createRef<Line>(), sayi = createRef<Txt>(), sonsuz = createRef<Txt>(), saat = createRef<Node>();
    r().add(<><Baslik metin="Ekranda kalma süresi" />
      <Node ref={saat} x={-300} y={40}>
        <Rect y={-230} width={60} height={50} radius={8} fill={MUREKKEP} />
        <Circle size={380} fill={KREM} stroke={MUREKKEP} lineWidth={12} />
        {[...Array(12)].map((_, i) => <Line points={[[0, -165], [0, -140]]} rotation={i * 30} stroke={MUREKKEP} lineWidth={6} />)}
        <Line ref={ibre} points={[[0, 0], [0, -140]]} stroke={KIRMIZI} lineWidth={10} lineCap="round" />
        <Circle size={30} fill={MUREKKEP} />
      </Node>
      <Txt ref={sayi} x={330} y={0} fontFamily={SANS} fontWeight={900} fontSize={260} fill={KIRMIZI} text={() => `≈${Math.round(sn())}`} />
      <Txt x={330} y={170} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={64} fill={MUREKKEP} text="saniye" />
      <Txt ref={sonsuz} x={330} y={0} fontFamily={SERIF} fontWeight={700} fontSize={300} fill={ALTIN} text="∞" opacity={0} scale={0.4} /></>);
    yield* gec(4, r);
    yield* until(K(4, 'neredeyse') - 0.1);
    yield* all(sn(9, 2.2, linear), ibre().rotation(360 * 9 / 60 * 4, 2.2, linear));
    yield* until(K(4, 'Dokuz') - 0.1);
    yield* all(sayi().scale(1.25, 0.2).to(1, 0.3), saat().rotation(-6, 0.1).to(6, 0.1).to(0, 0.1));
    yield* until(K(4, 'sonsuzluk') - 0.15);
    yield* all(sayi().opacity(0, 0.3), sonsuz().opacity(1, 0.3), sonsuz().scale(1, 0.6, easeOutElastic), ibre().rotation(ibre().rotation() + 720, 1.2, easeInOutCubic));
  }

  // ---------- 5: sorular ----------
  {
    const r = yeniKok();
    const k1 = createRef<Rect>(), k2 = createRef<Rect>(), cvp = createRef<Txt>(), kalem = createRef<Node>();
    r().add(<><Baslik metin="Video bitince…" />
      <Kart ref={k1} x={0} y={-160} w={1300} h={150} scale={0}>
        <Txt x={-240} fontFamily={SERIF} fontWeight={700} fontSize={58} fill={MUREKKEP} text="1) Kaç pas saydın?" />
        <Txt ref={cvp} x={390} fontFamily={SANS} fontWeight={900} fontSize={70} fill={YESIL} text="15 ✓" opacity={0} />
      </Kart>
      <Kart ref={k2} x={0} y={90} w={1300} h={170} fill={'#FDEEE8'} kenar={KIRMIZI} scale={0}>
        <Txt fontFamily={SERIF} fontWeight={700} fontSize={56} fill={KIRMIZI} text="2) Alışılmadık bir şey gördün mü?" />
      </Kart>
      <Node ref={kalem} x={760} y={-60} rotation={30} opacity={0}>
        <Rect width={34} height={200} radius={6} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
        <Line points={[[-17, 100], [0, 140], [17, 100]]} closed fill={TEN} stroke={MUREKKEP} lineWidth={4} />
      </Node></>);
    yield* gec(5, r);
    yield* until(K(5, 'önce') - 0.1);
    yield* pop(k1);
    yield* all(kalem().opacity(1, 0.2), kalem().position([520, -230], 0.5, easeInOutCubic), chain(waitFor(0.4), cvp().opacity(1, 0.3)));
    yield* until(K(5, 'asıl') - 0.1);
    yield* all(kalem().opacity(0, 0.3), pop(k2));
    yield* until(K(5, '"Videoda') - 0.1);
    yield* k2().scale(1.06, 0.25).to(1, 0.3);
    yield* k2().rotation(-1.5, 0.15).to(1.5, 0.15).to(0, 0.15);
  }

  // ---------- 6: sonuç ----------
  {
    const r = yeniKok();
    const kisi = createRefArray<Node>(), kapali = createRefArray<Line>();
    const bas = createRef<Txt>(), yar = createRef<Txt>(), lej1 = createRef<Txt>(), lej2 = createRef<Txt>();
    const gorme = [1, 2, 4, 7, 8, 10, 13, 15, 16, 19];
    r().add(<><Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={KIRMIZI} text="Sonuç: inanılmaz!" scale={0.6} opacity={0} />
      {[...Array(20)].map((_, i) => <Node ref={kisi} x={-640 + (i % 10) * 142} y={-170 + Math.floor(i / 10) * 230} scale={0}>
        <Circle y={-45} size={70} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
        <Line ref={kapali} points={[[-18, -45], [18, -45]]} stroke={MUREKKEP} lineWidth={5} opacity={0} />
        <Circle x={-12} y={-48} size={10} fill={MUREKKEP} />
        <Circle x={12} y={-48} size={10} fill={MUREKKEP} />
        <Rect y={35} width={80} height={80} radius={20} fill={YESIL} stroke={MUREKKEP} lineWidth={4} />
      </Node>)}
      <Txt ref={yar} x={0} y={260} fontFamily={SANS} fontWeight={900} fontSize={96} fill={KIRMIZI} text="≈ YARISI GÖRMEDİ" opacity={0} />
      <Txt ref={lej1} x={-420} y={-330} fontFamily={SANS} fontWeight={700} fontSize={40} fill={YESIL} text="● gördü" opacity={0} />
      <Txt ref={lej2} x={420} y={-330} fontFamily={SANS} fontWeight={700} fontSize={40} fill={KIRMIZI} text="● görmedi" opacity={0} /></>);
    yield* gec(6, r);
    yield* all(bas().opacity(1, 0.3), bas().scale(1, 0.6, easeOutElastic));
    yield* until(K(6, 'İzleyenlerin') - 0.1);
    yield* sequence(0.04, ...kisi.map(k => k.scale(1, 0.3, easeOutBack)));
    yield* until(K(6, 'yarısı') - 0.1);
    yield* all(bas().opacity(0, 0.3), lej1().opacity(1, 0.3), lej2().opacity(1, 0.3),
      sequence(0.08, ...gorme.map(i => all(kisi[i].childAs<Rect>(4).fill(KIRMIZI, 0.3), kapali[i].opacity(1, 0.2),
        kisi[i].childAs<Circle>(2).opacity(0, 0.2), kisi[i].childAs<Circle>(3).opacity(0, 0.2)))));
    yield* all(yar().opacity(1, 0.3), yar().scale(1.12, 0.2).to(1, 0.3));
    yield* until(K(6, 'Bazıları') - 0.2);
    const ad = insan({x: 820, y: 330, s: 0.9, govde: KIRMIZI}), bl = createRef<Rect>();
    r().add(<>{ad.node}<Balon ref={bl} x={380} y={250} metin="“Video değişmiş!”" boy={50} /></>);
    ad.node.x(1150);
    yield* all(yar().opacity(0, 0.3), ad.node.x(820, 0.5, easeOutCubic), chain(waitFor(0.3), balonAc(bl)), ad.kolSag(-140, 0.5));
    yield* ad.kolSag(-100, 0.25).to(-140, 0.25);
  }

  // ---------- 7: dikkat körlüğü ----------
  {
    const r = yeniKok();
    const neden = createRef<Txt>(), dk = createRef<Txt>(), sahne = createRef<Node>(), perde = createRef<Node>(), delik = createRef<Circle>();
    r().add(<><Txt ref={neden} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={KIRMIZI} text="Neden?" scale={0} y={-40} />
      <Node ref={sahne} opacity={0} /></>);
    const s = saha(sahne(), {});
    const g = goril({x: 0, y: 330, s: 0.95});
    sahne().add(g.node);
    sahne().add(<Node ref={perde} cache opacity={0}>
      <Rect y={-90} width={1920} height={900} fill={'rgba(30,24,20,0.78)'} />
      <Circle ref={delik} x={-690} y={190} size={240} fill={'#000'} compositeOperation={'destination-out'} />
    </Node>);
    r().add(<Txt ref={dk} y={-380} fontFamily={SERIF} fontWeight={700} fontSize={110} fill={KIRMIZI} text="Dikkat Körlüğü" opacity={0} scale={0.7} />);
    yield* gec(7, r);
    yield* neden().scale(1, 0.55, easeOutBack);
    yield* until(K(7, 'dikkat') - 0.15);
    yield* all(neden().opacity(0, 0.3), sahne().opacity(1, 0.4), chain(waitFor(0.15), all(dk().opacity(1, 0.35), dk().scale(1, 0.5, easeOutBack))));
    yield s.pasla(12, 0.6);
    yield* until(K(7, 'Beynin') - 0.1);
    yield* perde().opacity(1, 0.5);
    delik().position(() => s.t1().position());
    yield* until(K(7, 'sessizce') - 0.1);
    yield* all(g.n().opacity(0.25, 0.6), g.kolSol(-60, 0.3));
    yield* until(K(7, 'Gözün') - 0.1);
    const v1 = createRef<Rect>(), v2 = createRef<Rect>();
    r().add(<><Kart ref={v1} x={-430} y={-230} w={600} h={120} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={52} fill={YESIL} text="Göz görür ✓" /></Kart>
      <Kart ref={v2} x={430} y={-230} w={600} h={120} fill={'#FDEEE8'} kenar={KIRMIZI} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={52} fill={KIRMIZI} text="Zihin fark etmez ✗" /></Kart></>);
    yield* pop(v1);
    yield* until(K(7, 'zihnin') - 0.1);
    yield* pop(v2);
  }

  // ---------- 8: güven yanılsaması ----------
  {
    const r = yeniKok();
    const ad = insan({x: -300, y: 330, s: 1.3, govde: MAVI});
    const g = goril({x: 1200, y: 330, s: 0.85});
    const bl = createRef<Rect>(), dm = createRef<Rect>();
    r().add(<><Baslik metin="Kimse bunu kendine yakıştırmaz" boy={76} />{g.node}{ad.node}
      <Balon ref={bl} x={180} y={-170} metin={'“Ben olsam\nkesin görürdüm!”'} boy={56} />
      <Damga ref={dm} x={150} y={150} metin="YANILSAMA" boy={84} aci={-8} /></>);
    yield* gec(8, r);
    yield* until(K(8, '"Ben') - 0.1);
    yield* all(balonAc(bl), ad.kolSol(150, 0.5), ad.kolSag(-150, 0.5), ad.node.scale(1.05, 0.5));
    yield* yuru(g, -700, 1.6);
    yield* until(K(8, 'Asıl') - 0.1);
    yield* all(damgaVur(dm), yumrukla(g, 2));
  }

  // ---------- 9: her yerde ----------
  {
    const r = yeniKok();
    const kartlar = createRefArray<Rect>();
    const veri: [string, string][] = [['Şoförler', KIRMIZI], ['Pilotlar', '#6E78A0'], ['Polisler', ALTIN], ['Doktorlar', YESIL]];
    const ikon = (i: number) => i === 0 ? <Node y={-60}><Circle size={150} stroke={MUREKKEP} lineWidth={14} /><Circle size={30} fill={MUREKKEP} />
        <Line points={[[-70, 0], [70, 0]]} stroke={MUREKKEP} lineWidth={12} /><Line points={[[0, 0], [0, 70]]} stroke={MUREKKEP} lineWidth={12} /></Node>
      : i === 1 ? <Node y={-60}><Line points={[[-90, 0], [90, 0]]} stroke={MUREKKEP} lineWidth={26} lineCap="round" />
        <Line points={[[-10, 0], [-50, -70], [20, 0], [-50, 70]]} closed fill={'#6E78A0'} stroke={MUREKKEP} lineWidth={5} />
        <Line points={[[-80, 0], [-100, -36]]} stroke={MUREKKEP} lineWidth={10} /></Node>
      : i === 2 ? <Node y={-60}><Yildiz x={0} y={0} s={80} c={ALTIN} /><Circle size={34} fill={KREM} stroke={MUREKKEP} lineWidth={4} /></Node>
      : <Node y={-60}><Rect width={50} height={150} fill={KIRMIZI} /><Rect width={150} height={50} fill={KIRMIZI} /></Node>;
    r().add(<><Baslik metin="Deney dünyaca ünlü oldu" />
      {veri.map(([t, c], i) => <Kart ref={kartlar} x={-660 + i * 440} y={20} w={380} h={420} kenar={c} scale={0}>
        {ikon(i)}
        <Txt y={120} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={MUREKKEP} text={t} />
      </Kart>)}</>);
    yield* gec(9, r);
    yield* until(K(9, 'Şoförler') - 0.1); yield* pop(kartlar[0]);
    yield* until(K(9, 'pilotlar') - 0.1); yield* pop(kartlar[1]);
    yield* until(K(9, 'polisler') - 0.1); yield* pop(kartlar[2]);
    yield* until(K(9, 'doktorlar') - 0.1); yield* pop(kartlar[3]);
    yield* until(K(9, 'dikkat') - 0.1);
    yield* sequence(0.12, ...kartlar.map(k => k.rotation(-4, 0.15).to(4, 0.15).to(0, 0.15)));
  }

  // ---------- 10: 2013 radyologlar ----------
  {
    const r = yeniKok();
    const d = createRef<Txt>(), d2 = createRef<Txt>();
    r().add(<><Txt ref={d} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={170} fill={KIRMIZI} text="Ama dur!" scale={2} opacity={0} />
      <Txt ref={d2} y={110} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={80} fill={MUREKKEP} text="Hikâye burada bitmiyor…" opacity={0} /></>);
    yield* gec(10, r);
    yield* all(d().opacity(1, 0.15), d().scale(1, 0.35, easeOutBack), chain(waitFor(0.6), d2().opacity(1, 0.5)));
    yield* until(K(10, "2013'te") - 0.2);
    const k = yeniKok();
    const dok = createRefArray<Node>(), sayi = createSignal(0), tar = createRef<Node>(), bul = createRefArray<Circle>(), buyutec = createRef<Node>();
    k().add(<><Baslik metin="2013 · Boston: uzmanlarla deneme" boy={76} />
      {[...Array(24)].map((_, i) => <Node ref={dok} x={-800 + (i % 6) * 90} y={-200 + Math.floor(i / 6) * 120} scale={0}>
        <Circle y={-25} size={46} fill={KREM} stroke={MUREKKEP} lineWidth={3} />
        <Rect y={22} width={56} height={50} radius={12} fill={BEYAZ} stroke={MUREKKEP} lineWidth={3} />
        <Line points={[[-8, 0], [0, 12], [8, 0]]} stroke={MAVI} lineWidth={4} y={10} />
      </Node>)}
      <Txt x={-575} y={300} fontFamily={SANS} fontWeight={800} fontSize={64} fill={KIRMIZI} text={() => `${Math.round(sayi())} radyolog`} />
      <Node ref={tar} x={420} y={0} scale={0}>
        <Rect width={720} height={560} radius={20} fill={TARAMA} stroke={MUREKKEP} lineWidth={6} />
        <Line points={[[-40, -200], [-150, -190], [-250, -80], [-260, 120], [-200, 220], [-60, 190], [-40, 0]]} closed radius={60} fill={'#6B7280'} opacity={0.8} />
        <Line points={[[40, -200], [150, -190], [250, -80], [260, 120], [200, 220], [60, 190], [40, 0]]} closed radius={60} fill={'#6B7280'} opacity={0.8} />
        {[[-170, -60], [180, 40], [-120, 120], [140, -110]].map(([x, y]) => <Circle ref={bul} x={x} y={y} size={22} fill={'#E5E7EB'} opacity={0} />)}
      </Node>
      <Node ref={buyutec} x={600} y={300} opacity={0}>
        <Circle size={130} stroke={ALTIN} lineWidth={12} fill={'rgba(255,255,255,0.12)'} />
        <Line points={[[45, 45], [110, 110]]} stroke={ALTIN} lineWidth={20} lineCap="round" />
      </Node></>);
    yield* gecis(onceki, k); onceki = k;
    yield* until(K(10, "Boston'da") - 0.1);
    yield* pop(tar);
    yield* until(K(10, 'Yirmi') - 0.1);
    yield* all(sequence(0.04, ...dok.map(o => o.scale(1, 0.25, easeOutBack))), sayi(24, 1.0, linear));
    yield* until(K(10, 'akciğer') - 0.1);
    yield* tar().scale(1.06, 0.2).to(1, 0.3);
    yield* until(K(10, 'küçük') - 0.1);
    yield* all(sequence(0.15, ...bul.map(b => b.opacity(1, 0.2))), buyutec().opacity(1, 0.2),
               chain(buyutec().position([250, -60], 0.5, easeInOutCubic), buyutec().position([600, 40], 0.5, easeInOutCubic)));
  }

  // ---------- 11: gizli goril ----------
  {
    const r = yeniKok();
    const tar = createRef<Node>(), gg = createRef<Node>(), kat = createSignal(1), katT = createRef<Txt>();
    const dok = createRefArray<Node>(), xs = createRefArray<Txt>(), yuzde = createSignal(0), yz = createRef<Txt>(), oran = createRef<Txt>();
    const iz = createRef<Line>();
    r().add(<><Baslik metin="Taramaya gizlenen goril" />
      <Node ref={tar} x={420} y={0}>
        <Rect width={720} height={560} radius={20} fill={TARAMA} stroke={MUREKKEP} lineWidth={6} />
        <Line points={[[-40, -200], [-150, -190], [-250, -80], [-260, 120], [-200, 220], [-60, 190], [-40, 0]]} closed radius={60} fill={'#6B7280'} opacity={0.8} />
        <Line points={[[40, -200], [150, -190], [250, -80], [260, 120], [200, 220], [60, 190], [40, 0]]} closed radius={60} fill={'#6B7280'} opacity={0.8} />
        {[[-170, -60], [180, 40], [-120, 120], [140, -110]].map(([x, y]) => <Circle x={x} y={y} size={22} fill={'#E5E7EB'} />)}
        <Node ref={gg} x={-150} y={-40} opacity={0}>
          <Circle y={-30} size={64} fill={'#E5E7EB'} />
          <Circle y={-78} size={40} fill={'#E5E7EB'} />
          <Line points={[[-28, -48], [-46, 6]]} stroke={'#E5E7EB'} lineWidth={14} lineCap="round" />
          <Line points={[[28, -48], [46, 6]]} stroke={'#E5E7EB'} lineWidth={14} lineCap="round" />
          <Line points={[[-14, -4], [-18, 26]]} stroke={'#E5E7EB'} lineWidth={14} lineCap="round" />
          <Line points={[[14, -4], [18, 26]]} stroke={'#E5E7EB'} lineWidth={14} lineCap="round" />
        </Node>
        <Line ref={iz} points={[[200, 200], [-100, 120], [140, -120], [-60, 60], [-150, -60], [-140, -40], [160, 20]]} stroke={ALTIN} lineWidth={5} lineDash={[14, 10]} end={0} />
      </Node>
      <Txt ref={katT} x={-470} y={-60} fontFamily={SANS} fontWeight={900} fontSize={170} fill={KIRMIZI} text={() => `${Math.round(kat())}×`} opacity={0} />
      <Txt x={-470} y={70} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={48} fill={MUREKKEP} text="ortalama tümörden büyük" opacity={0} ref={oran} /></>);
    yield* gec(11, r);
    yield* until(K(11, 'goril') - 0.15);
    yield* all(gg().opacity(1, 0.4), gg().scale(1.6, 0.3).to(1, 0.3), tar().childAs<Rect>(0).stroke(KIRMIZI, 0.3));
    yield* until(K(11, 'kırk') - 0.15);
    yield* all(katT().opacity(1, 0.2), oran().opacity(1, 0.4), kat(48, 1.0, easeOutCubic));
    // 24 radyologdan 20'si
    yield* until(K(11, 'Yirmi') - 0.2);
    yield* all(katT().opacity(0, 0.3), oran().opacity(0, 0.3));
    r().add(<>{[...Array(24)].map((_, i) => <Node ref={dok} x={-800 + (i % 6) * 90} y={-220 + Math.floor(i / 6) * 115} scale={0}>
        <Circle y={-25} size={46} fill={KREM} stroke={MUREKKEP} lineWidth={3} />
        <Rect y={22} width={56} height={50} radius={12} fill={BEYAZ} stroke={MUREKKEP} lineWidth={3} />
        <Txt ref={xs} y={0} fontFamily={SANS} fontWeight={900} fontSize={60} fill={KIRMIZI} text="✗" opacity={0} />
      </Node>)}
      <Txt ref={yz} x={-575} y={300} fontFamily={SANS} fontWeight={900} fontSize={120} fill={KIRMIZI} text={() => `%${Math.round(yuzde())}`} opacity={0} /></>);
    yield* sequence(0.03, ...dok.map(o => o.scale(1, 0.25, easeOutBack)));
    yield* until(K(11, 'yirmisi') - 0.1);
    yield* sequence(0.05, ...xs.slice(0, 20).map(x => all(x.opacity(1, 0.15), x.scale(1.4, 0.1).to(1, 0.15))));
    yield* until(K(11, 'Yüzde') - 0.1);
    yield* all(yz().opacity(1, 0.2), yuzde(83, 1.0, easeOutCubic));
    yield* yz().scale(1.2, 0.2).to(1, 0.3);
    yield* until(K(11, 'Göz') - 0.1);
    yield* iz().end(1, 2.6, easeInOutCubic);
    yield* until(K(11, 'gorilin') - 0.1);
    yield* gg().scale(1.5, 0.25).to(1, 0.3);
  }

  // ---------- 12: 2010 sürprizi ----------
  {
    const r = yeniKok();
    const k1 = createRef<Rect>(), k2 = createRef<Rect>(), s1 = createSignal(0), s2 = createSignal(0), alt = createRef<Txt>(), yt = createRef<Txt>();
    r().add(<><Baslik metin="Bir sürpriz daha!" />
      <Txt ref={yt} y={-300} fontFamily={SANS} fontWeight={800} fontSize={52} fill={GRI} text="2010 · Simons'ın yeni videosu" opacity={0} />
      <Kart ref={k1} x={-430} y={20} w={680} h={420} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt y={-150} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={44} fill={MUREKKEP} text="Gorili bilenler · goril" />
        <Txt y={10} fontFamily={SANS} fontWeight={900} fontSize={150} fill={YESIL} text={() => `%${Math.round(s1())}`} />
        <Txt y={140} fontFamily={SANS} fontWeight={700} fontSize={44} fill={YESIL} text="gördü ✓" />
      </Kart>
      <Kart ref={k2} x={430} y={20} w={680} h={420} fill={'#FDEEE8'} kenar={KIRMIZI} scale={0}>
        <Txt y={-150} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={44} fill={MUREKKEP} text="Başka beklenmedik değişiklikler" />
        <Txt y={10} fontFamily={SANS} fontWeight={900} fontSize={150} fill={KIRMIZI} text={() => s2() < 0.5 ? '?' : `%${Math.round(s2())}`} />
        <Txt y={140} fontFamily={SANS} fontWeight={700} fontSize={44} fill={KIRMIZI} text="fark etti" />
      </Kart>
      <Txt ref={alt} y={310} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={50} fill={MUREKKEP} text="Gorili beklemek, başka sürprizleri görmeyi kolaylaştırmıyor" opacity={0} /></>);
    yield* gec(12, r);
    yield* until(K(12, "2010'da") - 0.1);
    yield* yt().opacity(1, 0.4);
    yield* until(K(12, 'Gorili') - 0.1);
    yield* pop(k1);
    yield* until(K(12, 'hepsi') - 0.1);
    yield* s1(100, 0.9, easeOutCubic);
    yield* until(K(12, 'Ama') - 0.1);
    yield* pop(k2);
    yield* k2().rotation(-3, 0.12).to(3, 0.12).to(0, 0.12);
    yield* until(K(12, 'yüzde') - 0.1);
    yield* s2(17, 0.9, easeOutCubic);
    yield* until(K(12, 'Yani') - 0.1);
    yield* all(alt().opacity(1, 0.5), alt().y(290, 0.5));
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
    const ad = insan({x: -700, y: 330, s: 1.2, govde: MAVI});
    const tel = createRef<Rect>(), parlak = createRef<Rect>(), g = goril({x: 560, y: 330, s: 0.9}), unl = createRef<Txt>(), not = createRef<Txt>();
    r().add(<>{dersBas(1, 'Telefona bakarak yürüme!')}{g.node}{ad.node}
      <Rect ref={tel} x={-610} y={-80} width={50} height={86} radius={8} fill={SIYAH} stroke={MUREKKEP} lineWidth={3} />
      <Rect ref={parlak} x={-610} y={-80} width={36} height={66} radius={4} fill={'#9FD3FF'} />
      <Txt ref={unl} x={560} y={-150} fontFamily={SANS} fontWeight={900} fontSize={140} fill={KIRMIZI} text="!" scale={0} />
      <Txt ref={not} x={0} y={-230} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={48} fill={GRI} text="ekrana kilitlenen zihin, önündekini göremez" opacity={0} /></>);
    ad.kolSag(-110);
    tel().position(() => [ad.node.x() + 90, -80]); parlak().position(() => [ad.node.x() + 90, -80]);
    yield* gec(14, r);
    yield loop(6, () => parlak().opacity(0.6, 0.3).to(1, 0.3));
    yield* until(K(14, 'Telefona') - 0.1);
    yield* all(ad.node.x(150, 2.4, linear), loop(5, () => ad.node.rotation(3, 0.24).to(-3, 0.24)));
    yield* until(K(14, 'Ekrana') - 0.2);
    yield* all(not().opacity(1, 0.4), ad.node.x(300, 1.2, linear));
    yield* until(K(14, 'gorili') - 0.15);
    yield* all(unl().scale(1, 0.3, easeOutBack), yumrukla(g, 2), ad.node.rotation(-8, 0.2).to(0, 0.3));
  }

  // ---------- 15: ders 2 ----------
  {
    const r = yeniKok();
    const a = insan({x: -560, y: 330, s: 1.2, govde: MAVI}), b = insan({x: 300, y: 330, s: 1.2, govde: YESIL});
    const bl = createRef<Rect>(), x = createRef<Txt>(), byt = createRef<Node>(), k = createRef<Rect>();
    r().add(<>{dersBas(2, '“Ben kesin görürdüm” deme!')}{a.node}
      <Balon ref={bl} x={-220} y={-180} metin="“Ben kesin görürdüm!”" boy={50} />
      <Txt ref={x} x={-220} y={-180} fontFamily={SANS} fontWeight={900} fontSize={200} fill={KIRMIZI} text="✗" scale={0} />
      {b.node}
      <Node ref={byt} x={430} y={-60} scale={0}>
        <Circle size={130} stroke={ALTIN} lineWidth={12} fill={'rgba(255,255,255,0.3)'} />
        <Line points={[[45, 45], [110, 110]]} stroke={ALTIN} lineWidth={20} lineCap="round" />
      </Node>
      <Kart ref={k} x={600} y={210} w={460} h={110} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={48} fill={YESIL} text="ikinci bir göz" /></Kart></>);
    b.node.opacity(0);
    yield* gec(15, r);
    yield* until(K(15, '"Ben') - 0.1);
    yield* all(balonAc(bl), a.kolSol(150, 0.4), a.kolSag(-150, 0.4));
    yield* until(K(15, 'deme') - 0.1);
    yield* x().scale(1, 0.3, easeOutBack);
    yield* until(K(15, 'Herkes') - 0.1);
    yield* all(bl().opacity(0.3, 0.3), x().opacity(0, 0.3), a.kolSol(25, 0.4), a.kolSag(-25, 0.4));
    yield* until(K(15, 'Önemli') - 0.1);
    yield* all(b.node.opacity(1, 0.3), b.kolSag(-120, 0.5), pop(byt));
    yield* until(K(15, 'ikinci') - 0.1);
    yield* all(pop(k), byt().position([380, -100], 0.4).to([470, -40], 0.4));
  }

  // ---------- 16: ders 3 ----------
  {
    const r = yeniKok();
    const byt = createRef<Node>(), carpi = createRefArray<Txt>(), cicek = createRefArray<Node>(), alt = createRef<Txt>(), grup = createRef<Node>();
    const cx = [-560, -280, 0, 280, 560], cr = [KIRMIZI, ALTIN, '#6E78A0', YESIL, KIRMIZI];
    r().add(<>{dersBas(3, 'Neyi aradığını seç!')}
      <Node ref={grup}>
        {[[-500, -120], [-150, 60], [250, -80], [520, 120]].map(([x, y]) => <Txt ref={carpi} x={x} y={y} fontFamily={SANS} fontWeight={900} fontSize={90} fill={KIRMIZI} text="✗" opacity={0} />)}
        {cx.map((x, i) => <Node ref={cicek} x={x} y={250} scale={0}>
          <Line points={[[0, 0], [0, -120]]} stroke={YESIL} lineWidth={8} />
          {[0, 1, 2, 3, 4].map(j => <Circle x={Math.cos(j * 1.2566) * 34} y={-150 + Math.sin(j * 1.2566) * 34} size={50} fill={cr[i]} />)}
          <Circle y={-150} size={36} fill={ALTIN} stroke={MUREKKEP} lineWidth={3} />
        </Node>)}
      </Node>
      <Node ref={byt} x={-700} y={-100}>
        <Circle size={180} stroke={MUREKKEP} lineWidth={14} fill={'rgba(255,255,255,0.3)'} />
        <Line points={[[62, 62], [150, 150]]} stroke={MUREKKEP} lineWidth={24} lineCap="round" />
      </Node>
      <Txt ref={alt} y={-240} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={56} fill={YESIL} text="Arada bir dur, büyük resme bak" opacity={0} /></>);
    yield* gec(16, r);
    yield* until(K(16, 'Sadece') - 0.2);
    for (let i = 0; i < 4; i++) {
      const c = carpi[i];
      yield* all(byt().position([c.x() - 20, c.y() - 20], 0.35, easeInOutCubic), chain(waitFor(0.25), c.opacity(1, 0.15)));
    }
    yield* until(K(16, 'Arada') - 0.1);
    yield* all(byt().scale(0, 0.4), ...carpi.map(c => c.opacity(0, 0.3)), alt().opacity(1, 0.5),
               sequence(0.12, ...cicek.map(c => c.scale(1, 0.5, easeOutBack))));
    yield* until(K(16, 'büyük') - 0.1);
    yield* grup().scale(0.92, 0.6, easeInOutCubic).to(1, 0.6, easeInOutCubic);
  }

  // ---------- 17: kapanış dersi ----------
  {
    const r = yeniKok();
    const t1 = createRef<Txt>(), t2 = createRef<Txt>(), perde = createRef<Node>(), delik = createRef<Circle>();
    r().add(<>
      {[...Array(14)].map((_, i) => <Yildiz x={-800 + (i % 7) * 260} y={-120 + Math.floor(i / 7) * 260} s={40} c={i % 3 ? ALTIN : YESIL} />)}
      <Node scale={0.75} y={0}>{goril({x: 400, y: 300}).node}</Node>
      <Node ref={perde} cache opacity={0}>
        <Rect y={-90} width={1920} height={900} radius={0} fill={'rgba(30,24,20,0.85)'} />
        <Circle ref={delik} x={-380} y={20} size={1400} fill={'#000'} compositeOperation={'destination-out'} />
      </Node>
      <Txt ref={t1} y={-360} fontFamily={SERIF} fontWeight={700} fontSize={80} fill={MUREKKEP} text="Her şeyi gördüğünü sanırsın…" opacity={0} />
      <Txt ref={t2} y={300} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={70} fill={ALTIN} text="…ama sadece baktığın yeri görürsün" opacity={0} /></>);
    yield* gec(17, r);
    yield* t1().opacity(1, 0.5);
    yield* until(K(17, 'ama') - 0.2);
    yield* all(perde().opacity(1, 0.4), delik().size(300, 1.0, easeInOutCubic), t1().fill(KREM, 0.4), chain(waitFor(0.5), t2().opacity(1, 0.5)));
    yield* delik().position([-100, -40], 0.8, easeInOutCubic).to([-380, 20], 0.8, easeInOutCubic);
  }

  // ---------- 18: sıradaki bölüm ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), cocuk = insan({x: 80, y: 330, s: 0.7, govde: KIRMIZI}), bulut = createRef<Rect>(), soru = createRef<Txt>();
    const dukkan = createRefArray<Node>();
    const renk = [MAVI, ALTIN, YESIL, '#E1BEC8'];
    r().add(<><Txt y={-430} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="SIRADAKİ BÖLÜM" />
      <Txt ref={bas} y={-330} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text="Hiç yaşanmamış bir anı…" />
      {renk.map((c, i) => <Node ref={dukkan} x={-690 + i * 460} y={110} scale={0}>
        <Rect width={360} height={300} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        <Rect y={-150} width={380} height={70} fill={c} stroke={MUREKKEP} lineWidth={5} />
        <Rect y={60} width={110} height={180} fill={ACIK} stroke={MUREKKEP} lineWidth={4} />
      </Node>)}
      {cocuk.node}
      <Rect ref={bulut} x={420} y={-170} width={380} height={170} radius={85} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        <Txt ref={soru} fontFamily={SERIF} fontWeight={700} fontSize={110} fill={KIRMIZI} text="?" />
      </Rect></>);
    yield* gec(18, r);
    yield* sequence(0.15, ...dukkan.map(d => d.scale(1, 0.4, easeOutBack)));
    yield* until(K(18, 'çocukluk') - 0.2);
    yield* all(pop(bulut), cocuk.kolSol(60, 0.4), cocuk.kolSag(-60, 0.4));
    yield* until(K(18, 'bazıları') - 0.1);
    yield* soru().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2);
    yield loop(10, () => cocuk.node.position.x(cocuk.node.x() > 0 ? -260 : 160, 0.9, easeInOutCubic));
    yield* until(K(18, 'Alışveriş') - 0.1);
    yield* bas().opacity(0, 0.15);
    bas().text('Sahte Anılar · Loftus');
    yield* all(bas().opacity(1, 0.2), bas().scale(1.12, 0.2).to(1, 0.3));
    yield* until(189.5);
  }
});
