// Bölüm 10 · Sahte Anılar: Alışveriş Merkezinde Kaybolmak (Loftus & Pickrell, 1995) — Motion Canvas sahneleri (BirAdım kiti: ./lib)
import {makeScene2D, Txt, Rect, Circle, Line, Node} from '@motion-canvas/2d';
import {all, chain, createRef, createRefArray, createSignal, easeOutBack, easeOutCubic, easeInOutCubic, easeOutElastic,
        easeInCubic, linear, sequence, waitFor, loop, Reference} from '@motion-canvas/core';
import {KAGIT, MUREKKEP, KIRMIZI, ALTIN, YESIL, GRI, ACIK, KREM, TEN, MAVI, SERIF, SANS, K, P, KEL, until, zemin, insan, Balon, balonAc,
        Kart, Damga, damgaVur, baslikKarti, altyazi, gecis, Yildiz} from './lib';

const BEYAZ = '#FFFFFF', PEMBE = '#E1BEC8', MOR = '#6E78A0', SAC = '#D9D4CC', TURUNCU = '#C8742D';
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

/** Dükkân cephesi */
const Dukkan = (p: {x: number, y: number, c: string, ref?: any, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 1}>
    <Rect width={360} height={300} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
    <Rect y={-150} width={380} height={70} fill={p.c} stroke={MUREKKEP} lineWidth={5} />
    {[-140, -70, 0, 70, 140].map(x => <Line points={[[x - 35, -115], [x, -95], [x + 35, -115]]} stroke={MUREKKEP} lineWidth={4} />)}
    <Rect x={-90} y={10} width={120} height={110} fill={'#CFE0EA'} stroke={MUREKKEP} lineWidth={4} />
    <Rect x={95} y={60} width={110} height={180} fill={ACIK} stroke={MUREKKEP} lineWidth={4} />
  </Node>;

/** Yaşlı kadın: gri saç, baston. y = ayak tabanı */
function yasli(o: {x: number, y: number, s?: number}) {
  const s = o.s ?? 1;
  const h = insan({x: 0, y: 0, s, govde: MOR});
  const n = createRef<Node>();
  const node = <Node ref={n} x={o.x} y={o.y}>
    {h.node}
    <Circle y={-262 * s} size={70 * s} fill={SAC} stroke={MUREKKEP} lineWidth={5} startAngle={180} endAngle={360} />
    <Circle y={-300 * s} size={34 * s} fill={SAC} stroke={MUREKKEP} lineWidth={4} />
    <Line points={[[78 * s, -110 * s], [92 * s, 0]]} stroke={TURUNCU} lineWidth={10 * s} lineCap="round" />
  </Node>;
  return {node, n, kolSol: h.kolSol, kolSag: h.kolSag};
}

/** Anı kartı (polaroid): içinde küçük çizim */
function ani(o: {x: number, y: number, ref?: any, cizim: number, renk?: string, s?: number, aci?: number}) {
  const c = o.cizim;
  const ic = c === 0 ? <Node><Rect y={20} width={150} height={70} radius={10} fill={YESIL} /><Circle x={-40} y={-30} size={50} fill={ALTIN} /></Node>   // tatil/park
    : c === 1 ? <Node><Rect y={10} width={110} height={90} fill={KIRMIZI} /><Line points={[[-70, -30], [0, -80], [70, -30]]} closed fill={TURUNCU} /></Node> // ev
    : c === 2 ? <Node><Rect y={20} width={120} height={60} radius={8} fill={PEMBE} /><Rect y={-20} width={20} height={30} fill={ALTIN} /><Circle y={-45} size={16} fill={KIRMIZI} /></Node> // pasta
    : <Node>{[-50, 0, 50].map((x, i) => <Rect x={x} y={10} width={44} height={70} fill={[MAVI, ALTIN, YESIL][i]} stroke={MUREKKEP} lineWidth={3} />)}
        <Circle x={0} y={-50} size={30} fill={KAGIT} stroke={MUREKKEP} lineWidth={3} /><Txt x={60} y={-50} fontFamily={SANS} fontWeight={900} fontSize={40} fill={KIRMIZI} text="?" /></Node>; // AVM
  return <Node ref={o.ref} x={o.x} y={o.y} scale={o.s ?? 1} rotation={o.aci ?? 0}>
    <Rect width={240} height={280} fill={KREM} stroke={MUREKKEP} lineWidth={4} shadowColor={'rgba(120,100,80,0.35)'} shadowBlur={18} shadowOffset={[8, 10]} />
    <Rect y={-24} width={200} height={190} fill={o.renk ?? '#EFE6D6'} stroke={MUREKKEP} lineWidth={3} />
    <Node y={-24}>{ic}</Node>
  </Node>;
}

/** gözyaşı damlaları (bir kez) */
function* gozyasi(par: Node, x: number, y: number, kez = 4) {
  for (let i = 0; i < kez; i++) {
    const d = createRef<Circle>();
    par.add(<Circle ref={d} x={x + (i % 2 ? 14 : -14)} y={y} size={14} fill={'#6FA8DC'} />);
    yield* all(d().y(y + 70, 0.45, easeInCubic), d().opacity(0, 0.45));
    d().remove();
  }
}

/** küçük kişi simgesi */
const Kisi = (p: {x: number, y: number, ref?: any, renk?: string, s?: number}) =>
  <Node ref={p.ref} x={p.x} y={p.y} scale={p.s ?? 0}>
    <Circle y={-30} size={42} fill={KREM} stroke={MUREKKEP} lineWidth={3} />
    <Rect y={16} width={52} height={46} radius={12} fill={p.renk ?? MAVI} stroke={MUREKKEP} lineWidth={3} />
  </Node>;

export default makeScene2D(function* (view) {
  zemin(view);
  yield altyazi(view);
  const yeniKok = () => { const r = createRef<Node>(); view.add(<Node ref={r} opacity={0} />); return r; };
  let onceki: Reference<Node> | null = null;
  function* gec(p: number, r: Reference<Node>) { yield* until(P(p) - 0.3); yield* gecis(onceki, r); onceki = r; }

  // ---------- 0: kanca ----------
  {
    const r = yeniKok();
    const ar = insan({x: -700, y: 330, s: 1.1, govde: YESIL});
    const kartlar = createRefArray<Node>(), dm = createRef<Rect>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Çocukluk hikâyelerin" />{ar.node}
      {[0, 1, 2, 3].map(i => ani({x: -260 + i * 300, y: 0, cizim: i, ref: kartlar, aci: [-6, 4, -3, 5][i], s: 0}))}
      <Damga ref={dm} x={640} y={180} metin="YAŞANMADI" boy={58} aci={-12} /></>);
    yield* gecis(null, r); onceki = r;
    yield* all(ar.kolSag(-110, 0.5), sequence(0.18, ...kartlar.map(k => all(k.scale(0.9, 0.45, easeOutBack), k.rotation(k.rotation() * -1, 0.45)))));
    yield* until(K(0, 'Birinde') - 0.1);
    yield* all(...kartlar.slice(0, 3).map(k => k.opacity(0.35, 0.4)), kartlar[3].scale(1.25, 0.5, easeOutBack), kartlar[3].position([640, 0], 0.5, easeInOutCubic), bas().opacity(0, 0.3));
    yield* until(K(0, 'kayboluyorsun') - 0.1);
    yield* kartlar[3].rotation(-8, 0.15).to(8, 0.15).to(0, 0.15);
    yield* until(K(0, 'Ama') - 0.1);
    yield* damgaVur(dm);
    // hatırlar mısın?
    yield* until(K(0, 'Sence') - 0.2);
    const k = yeniKok();
    const kisi = insan({x: -300, y: 330, s: 1.3, govde: MAVI});
    const bulut = createRef<Rect>(), soru = createRef<Txt>(), dm2 = createRef<Rect>(), bas2 = createRef<Txt>();
    k().add(<><Baslik ref={bas2} metin="Sence hatırlar mısın?" />{kisi.node}
      <Rect ref={bulut} x={300} y={-110} width={520} height={300} radius={150} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        {ani({x: -90, y: 0, cizim: 3, s: 0.7, aci: -5})}
        <Txt ref={soru} x={150} y={0} fontFamily={SERIF} fontWeight={700} fontSize={150} fill={KIRMIZI} text="?" />
      </Rect>
      <Circle x={40} y={60} size={40} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
      <Circle x={-90} y={0} size={26} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
      <Damga ref={dm2} x={300} y={200} metin="EMİN OLMA…" boy={66} aci={-5} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* all(pop(bulut, 0.5), kisi.kolSag(-150, 0.5));
    yield* until(K(0, 'Asla') - 0.1);
    yield* all(kisi.node.rotation(-6, 0.15).to(6, 0.15).to(-6, 0.15).to(0, 0.15), soru().rotation(15, 0.2).to(-15, 0.2).to(0, 0.2), kisi.kolSol(120, 0.4));
    yield* until(K(0, 'Emin') - 0.1);
    yield* all(damgaVur(dm2), kisi.kolSol(25, 0.3), kisi.kolSag(-25, 0.3));
    // başlık kartı
    yield* until(K(0, 've', 1) - 0.2);
    const b = yeniKok();
    b().add(<Node />);
    yield* gecis(onceki, b); onceki = b;
    const dk = createRefArray<Node>();
    const cocuk = insan({x: -700, y: 300, s: 0.6, govde: KIRMIZI});
    b().add(<>{[MAVI, ALTIN, YESIL, PEMBE].map((c, i) => <Dukkan ref={dk} x={-660 + i * 440} y={110} c={c} s={0.8} />)}{cocuk.node}</>);
    dk.forEach(d => d.scale(0));
    yield* all(baslikKarti(b(), 10, 'Sahte Anılar', 'Elizabeth Loftus & Jacqueline Pickrell · 1995'),
               sequence(0.12, ...dk.map(d => d.scale(0.8, 0.4, easeOutBack))),
               chain(waitFor(0.2), all(cocuk.node.x(650, 1.3, linear), loop(3, () => cocuk.node.rotation(4, 0.2).to(-4, 0.2)))));
  }

  // ---------- 1: 1995 Seattle ----------
  {
    const r = yeniKok();
    const yil = createSignal(1900), say = createSignal(0);
    const yt = createRef<Txt>(), un = createRef<Txt>();
    r().add(<>
      <Txt ref={yt} y={-20} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text={() => String(Math.round(yil()))} />
      <Txt ref={un} y={180} fontFamily={SERIF} fontWeight={700} fontSize={76} fill={MUREKKEP} text="Seattle · Washington Üniversitesi" opacity={0} />
    </>);
    yield* gec(1, r);
    yield* yil(1995, 1.1, easeOutCubic);
    yield* until(K(1, 'Seattle') - 0.1);
    yield* all(un().opacity(1, 0.4), un().y(150, 0.4));
    yield* until(K(1, 'Psikolog') - 0.2);
    yield* all(yt().scale(0.35, 0.6, easeInOutCubic), yt().position([-680, -330], 0.6, easeInOutCubic),
               un().scale(0.55, 0.6), un().position([-470, -250], 0.6, easeInOutCubic));
    const l = insan({x: -600, y: 330, s: 1.1, govde: KIRMIZI}), j = insan({x: -260, y: 330, s: 1.1, govde: ALTIN});
    const a1 = createRef<Txt>(), a2 = createRef<Txt>();
    r().add(<>{l.node}{j.node}
      <Txt ref={a1} x={-600} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text="Elizabeth Loftus" opacity={0} />
      <Txt ref={a2} x={-260} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text="Jacqueline Pickrell" opacity={0} /></>);
    l.node.scale(0); j.node.scale(0);
    yield* all(l.node.scale(1, 0.4, easeOutBack), chain(waitFor(0.15), j.node.scale(1, 0.4, easeOutBack)));
    yield* until(K(1, 'Elizabeth') - 0.1);
    yield* all(a1().opacity(1, 0.4), l.kolSag(-75, 0.5));
    yield* until(K(1, 'Jacqueline') - 0.1);
    yield* all(a2().opacity(1, 0.4), j.kolSol(75, 0.5));
    // 24 kişi
    const ks = createRefArray<Node>(), st = createRef<Txt>(), beyin = createRef<Node>();
    r().add(<>{[...Array(24)].map((_, i) => <Kisi ref={ks} x={160 + (i % 6) * 110} y={-170 + Math.floor(i / 6) * 120} renk={[MAVI, YESIL, ALTIN, PEMBE][i % 4]} />)}
      <Txt ref={st} x={435} y={320} fontFamily={SANS} fontWeight={800} fontSize={60} fill={KIRMIZI} text={() => `${Math.round(say())} kişi`} opacity={0} /></>);
    yield* until(K(1, 'yirmi') - 0.1);
    yield* all(st().opacity(1, 0.2), say(24, 1.0, linear), sequence(0.035, ...ks.map(k => k.scale(1, 0.25, easeOutBack))));
    yield* until(K(1, 'hafıza') - 0.1);
    r().add(<Node ref={beyin} x={435} y={-300} scale={0}>
      <Rect width={420} height={80} radius={40} fill={'#FDEEE8'} stroke={KIRMIZI} lineWidth={5} />
      <Txt fontFamily={SANS} fontWeight={800} fontSize={40} fill={KIRMIZI} text="HAFIZA DENEYİ" />
    </Node>);
    yield* all(pop(beyin), sequence(0.02, ...ks.map(k => k.y(k.y() - 12, 0.12).to(k.y(), 0.12))));
  }

  // ---------- 2: düzenek ----------
  {
    const r = yeniKok();
    const k = insan({x: 0, y: 300, s: 1.0, govde: MAVI});
    const ailem = [{x: -760, c: PEMBE, ad: 'Anne', w: 'Annesinden'}, {x: -560, c: MOR, ad: 'Baba', w: 'babasından'}, {x: -360, c: YESIL, ad: 'Ağabey', w: 'ağabeyinden'}]
      .map(a => ({...a, i: insan({x: a.x, y: 300, s: 0.95, govde: a.c})}));
    const adlar = createRefArray<Txt>(), lst = createRef<Node>(), satir = createRefArray<Node>(), sahte = createRef<Node>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Düzenek çok sinsi" />
      {k.node}{ailem.map(a => a.i.node)}
      {ailem.map(a => <Txt ref={adlar} x={a.x} y={-30} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text={a.ad} opacity={0} />)}
      <Node ref={lst} x={520} y={20} scale={0}>
        <Rect width={520} height={560} radius={16} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        <Rect y={-280} width={160} height={50} radius={10} fill={GRI} />
        <Txt y={-210} fontFamily={SERIF} fontWeight={700} fontSize={48} fill={MUREKKEP} text="Hikâyeler" />
        {[0, 1, 2].map(i => <Node ref={satir} y={-110 + i * 95} opacity={0}>
          <Rect width={440} height={74} radius={12} fill={'#ECF5EE'} stroke={YESIL} lineWidth={4} />
          <Txt x={-150} fontFamily={SANS} fontWeight={900} fontSize={44} fill={YESIL} text="✓" />
          <Txt x={30} fontFamily={SANS} fontWeight={700} fontSize={36} fill={MUREKKEP} text={`gerçek anı ${i + 1}`} />
        </Node>)}
        <Node ref={sahte} y={175} opacity={0} x={400}>
          <Rect width={440} height={74} radius={12} fill={'#FDEEE8'} stroke={KIRMIZI} lineWidth={4} />
          <Txt x={-150} fontFamily={SANS} fontWeight={900} fontSize={44} fill={KIRMIZI} text="✗" />
          <Txt x={30} fontFamily={SANS} fontWeight={700} fontSize={36} fill={KIRMIZI} text="UYDURMA" />
        </Node>
      </Node></>);
    ailem.forEach(a => a.i.node.opacity(0));
    k.node.x(-200); k.node.opacity(0);
    yield* gec(2, r);
    yield* until(K(2, 'Araştırmacılar') - 0.1);
    yield* all(k.node.opacity(1, 0.3), k.node.x(-110, 0.5), pop(lst));
    yield* until(K(2, 'konuşuyor') - 0.15);
    yield* all(k.kolSag(-120, 0.3).to(-30, 0.3), ...ailem.map(a => a.i.node.opacity(0.4, 0.4)));
    for (let i = 0; i < 3; i++) {
      yield* until(K(2, ailem[i].w) - 0.1);
      const a = ailem[i];
      yield* all(a.i.node.opacity(1, 0.25), adlar[i].opacity(1, 0.3), a.i.kolSag(-120, 0.3), satir[i].opacity(1, 0.3), chain(satir[i].x(-30, 0), satir[i].x(0, 0.3)));
    }
    yield* until(K(2, 'topluyorlar') - 0.1);
    yield* sequence(0.1, ...satir.map(s => s.scale(1.08, 0.15).to(1, 0.15)));
    yield* until(K(2, 'Sonra') - 0.1);
    yield* all(...ailem.map(a => all(a.i.node.opacity(0.35, 0.4), a.i.kolSag(-25, 0.4))), ...adlar.map(t => t.opacity(0.35, 0.4)));
    yield* until(K(2, 'uydurma') - 0.15);
    yield* all(sahte().opacity(1, 0.2), sahte().x(0, 0.5, easeOutCubic));
    yield* sahte().rotation(-3, 0.12).to(3, 0.12).to(0, 0.12);
  }

  // ---------- 3: uydurma hikâye ----------
  {
    const r = yeniKok();
    const dk = createRefArray<Node>();
    const anne = insan({x: -420, y: 330, s: 1.0, govde: PEMBE}), baba = insan({x: -260, y: 330, s: 1.05, govde: MOR});
    const coc = insan({x: -580, y: 330, s: 0.6, govde: KIRMIZI});
    const ya = yasli({x: 1150, y: 330, s: 0.95});
    const bes = createRef<Txt>(), dm = createRef<Rect>(), bas = createRef<Txt>();
    r().add(<><Baslik ref={bas} metin="Uydurma hikâye" />
      {[MAVI, ALTIN, YESIL, PEMBE].map((c, i) => <Dukkan ref={dk} x={-690 + i * 460} y={70} c={c} s={0.85} />)}
      <Rect x={0} y={345} width={1920} height={16} fill={ACIK} />
      {anne.node}{baba.node}{coc.node}{ya.node}
      <Txt ref={bes} x={-580} y={30} fontFamily={SANS} fontWeight={900} fontSize={70} fill={KIRMIZI} text="5 yaş" opacity={0} />
      <Damga ref={dm} x={0} y={-150} metin="HİÇ YAŞANMADI" boy={80} aci={-6} /></>);
    dk.forEach(d => d.opacity(0.55));
    yield* gec(3, r);
    yield* until(K(3, 'Beş') - 0.1);
    yield* all(bes().opacity(1, 0.3), bes().scale(1.2, 0.2).to(1, 0.3), coc.kolSol(60, 0.3));
    yield* until(K(3, 'alışveriş') - 0.1);
    yield* all(bas().opacity(0, 0.3), sequence(0.1, ...dk.map(d => all(d.opacity(1, 0.3), d.scale(0.9, 0.2).to(0.85, 0.2)))));
    yield* until(K(3, 'ayrılıp') - 0.1);
    yield* all(bes().opacity(0, 0.2), anne.node.x(-1150, 1.4, easeInCubic), baba.node.x(-1000, 1.4, easeInCubic),
               coc.node.x(0, 1.4, easeInOutCubic), loop(3, () => coc.node.rotation(5, 0.23).to(-5, 0.23)));
    yield* until(K(3, 'Ağlıyorsun') - 0.1);
    yield* all(gozyasi(r(), 0, 330 - 150 * 0.6 - 10, 5), coc.kolSol(150, 0.3), coc.kolSag(-150, 0.3), coc.node.scale(1.05, 0.3).to(1, 0.3));
    yield* until(K(3, 'yaşlı') - 0.2);
    yield* all(ya.n().x(250, 1.2, easeOutCubic), loop(3, () => ya.n().rotation(3, 0.2).to(-3, 0.2)), coc.kolSol(25, 0.3), coc.kolSag(-25, 0.3));
    yield* until(K(3, 'buluyor') - 0.1);
    yield* all(ya.kolSol(70, 0.4), coc.kolSag(-70, 0.4));
    yield* until(K(3, 'ailene') - 0.15);
    yield* all(anne.node.x(-560, 1.0, easeOutCubic), baba.node.x(-400, 1.0, easeOutCubic), coc.node.x(-230, 1.0, easeInOutCubic),
               ya.n().x(20, 1.0, easeInOutCubic), anne.kolSol(120, 0.6), baba.kolSag(-120, 0.6));
    yield* until(K(3, 'Aile') - 0.1);
    yield* all(...dk.map(d => d.opacity(0.3, 0.4)), coc.kolSag(-60, 0.4));
    yield* until(K(3, 'yaşanmadığını') - 0.15);
    yield* all(damgaVur(dm), chain(waitFor(0.25), r().x(10, 0.05).to(-10, 0.05).to(6, 0.05).to(0, 0.05)));
  }

  // ---------- 4: dört hikâye ----------
  {
    const r = yeniKok();
    const kartlar = createRefArray<Node>(), et = createRefArray<Txt>(), bas = createRef<Txt>();
    const sirasi = [0, 3, 1, 2];  // sahte (3) ikinci sırada
    r().add(<><Baslik ref={bas} metin="Dört kısa hikâye" />
      {sirasi.map((c, i) => <Node>{ani({x: -570 + i * 380, y: -20, cizim: c, ref: kartlar, s: 0})}
        <Txt ref={et} x={-570 + i * 380} y={190} fontFamily={SANS} fontWeight={800} fontSize={44} fill={c === 3 ? KIRMIZI : YESIL} text={c === 3 ? 'SAHTE' : 'GERÇEK'} opacity={0} /></Node>)}</>);
    yield* gec(4, r);
    yield* sequence(0.15, ...kartlar.map(k => all(k.scale(1, 0.4, easeOutBack), k.rotation(360, 0.5))));
    yield* until(K(4, 'Üçü') - 0.1);
    yield* sequence(0.15, ...[0, 2, 3].map(i => all(et[i].opacity(1, 0.3), et[i].scale(1.2, 0.15).to(1, 0.15))));
    yield* until(K(4, 'biri') - 0.1);
    yield* all(et[1].opacity(1, 0.3), et[1].scale(1.3, 0.2).to(1, 0.2), kartlar[1].rotation(354, 0.15).to(366, 0.15).to(360, 0.15));
    yield* until(K(4, 'bilmiyorlar') - 0.15);
    yield* all(...et.map(t => all(t.opacity(0, 0.3))), ...kartlar.map(k => k.scale(0.9, 0.3)));
    for (const t of et) { t.text('?'); t.fill(GRI); t.fontSize(80); }
    yield* sequence(0.1, ...et.map(t => t.opacity(1, 0.25)));
    // yaz!
    yield* until(K(4, 'Görev') - 0.2);
    const k = yeniKok();
    const kagit = createRef<Node>(), cz = createRefArray<Line>(), kalem = createRef<Node>(), g1 = createRef<Rect>(), g2 = createRef<Rect>(), bl = createRef<Rect>();
    k().add(<><Baslik metin="Hatırladığın her şeyi yaz!" />
      <Node ref={kagit} x={-420} y={30} scale={0}>
        <Rect width={520} height={600} radius={10} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        {[...Array(7)].map((_, i) => <Line ref={cz} points={[[-200, -220 + i * 75], [[180, 120, 200, 90, 170, 140, 60][i], -220 + i * 75]]} stroke={MOR} lineWidth={6} end={0} />)}
      </Node>
      <Node ref={kalem} x={-200} y={-200} rotation={30} opacity={0}>
        <Rect width={30} height={180} radius={6} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} offsetY={1} />
        <Line points={[[-15, 0], [0, 36], [15, 0]]} closed fill={TEN} stroke={MUREKKEP} lineWidth={4} />
      </Node>
      <Kart ref={g1} x={420} y={-140} w={560} h={120} scale={0}><Txt fontFamily={SANS} fontWeight={800} fontSize={48} fill={MUREKKEP} text="1. görüşme" /></Kart>
      <Kart ref={g2} x={420} y={20} w={560} h={120} scale={0}><Txt fontFamily={SANS} fontWeight={800} fontSize={48} fill={MUREKKEP} text="2. görüşme" /></Kart>
      <Balon ref={bl} x={420} y={220} metin="“Başka ne hatırlıyorsun?”" boy={48} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* all(pop(kagit), kalem().opacity(1, 0.3));
    yield* until(K(4, 'Hatırladığın') - 0.1);
    for (let i = 0; i < 7; i++) {
      const y = -220 + i * 75 + 30;
      kalem().position([-420 - 200, y - 36]);
      yield* all(cz[i].end(1, 0.3, linear), kalem().x(-420 + cz[i].parsedPoints()[1].x, 0.3, linear));
    }
    yield* until(K(4, 'iki') - 0.1);
    yield* all(kalem().opacity(0, 0.3), pop(g1), chain(waitFor(0.25), pop(g2)));
    yield* until(K(4, '"Başka') - 0.1);
    yield* balonAc(bl);
    yield* bl().scale(1.06, 0.2).to(1, 0.2);
  }

  // ---------- 5: sonuç ----------
  {
    const r = yeniKok();
    const ks = createRefArray<Node>(), bas = createRef<Txt>(), oran = createRef<Txt>(), pasta = createRef<Circle>(), not = createRef<Txt>();
    const kanan = [2, 7, 9, 14, 19, 21];
    r().add(<><Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={KIRMIZI} text="Sonuç: ürpertici!" scale={0.6} opacity={0} />
      {[...Array(24)].map((_, i) => <Kisi ref={ks} x={-780 + (i % 8) * 140} y={-170 + Math.floor(i / 8) * 190} renk={YESIL} />)}
      <Circle x={620} y={-40} size={340} fill={ACIK} stroke={MUREKKEP} lineWidth={6} />
      <Circle ref={pasta} x={620} y={-40} size={340} fill={KIRMIZI} startAngle={-90} endAngle={-90} closed />
      <Txt ref={oran} x={620} y={210} fontFamily={SANS} fontWeight={900} fontSize={80} fill={KIRMIZI} text="DÖRTTE BİR" opacity={0} />
      <Txt ref={not} x={-290} y={330} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={50} fill={MUREKKEP} text="hiç yaşanmamış kayboluşu “hatırladı”" opacity={0} /></>);
    yield* gec(5, r);
    yield* all(bas().opacity(1, 0.3), bas().scale(1, 0.6, easeOutElastic));
    yield* until(K(5, 'Yirmi') - 0.1);
    yield* sequence(0.03, ...ks.map(k => k.scale(1, 0.25, easeOutBack)));
    yield* until(K(5, 'dörtte') - 0.1);
    yield* all(pasta().endAngle(0, 0.8, easeOutCubic), oran().opacity(1, 0.3), oran().scale(1.15, 0.25).to(1, 0.3),
               sequence(0.1, ...kanan.map(i => all(ks[i].childAs<Rect>(1).fill(KIRMIZI, 0.3), ks[i].scale(1.25, 0.2).to(1, 0.2)))));
    yield* until(K(5, 'hiç') - 0.1);
    yield* not().opacity(1, 0.4);
    yield* until(K(5, 'Bazıları') - 0.1);
    const ek = createRefArray<Node>();
    r().add(<>{kanan.slice(0, 4).map(i => <Node ref={ek} x={ks[i].x() + 50} y={ks[i].y() - 75} scale={0}>
      <Rect width={110} height={50} radius={25} fill={KREM} stroke={KIRMIZI} lineWidth={3} />
      <Txt fontFamily={SANS} fontWeight={800} fontSize={26} fill={KIRMIZI} text="+ayrıntı" /></Node>)}</>);
    yield* all(bas().opacity(0, 0.3), sequence(0.25, ...ek.map(e => e.scale(1, 0.35, easeOutBack))));
    yield* sequence(0.1, ...ek.map(e => e.y(e.y() - 10, 0.15).to(e.y(), 0.15)));
  }

  // ---------- 6: hangisi uydurmaydı? ----------
  {
    const r = yeniKok();
    const bl = createRef<Rect>(), kartlar = createRefArray<Node>(), ks = createRefArray<Node>(), say = createSignal(0), st = createRef<Txt>(), dm = createRef<Rect>();
    const yanlis = [3, 8, 12, 17, 22];
    r().add(<>
      <Balon ref={bl} x={0} y={-380} metin="“Sence hangi hikâye uydurmaydı?”" boy={56} />
      {[0, 3, 1, 2].map((c, i) => ani({x: 140 + i * 210, y: -60, cizim: c, ref: kartlar, s: 0, aci: [-4, 3, -2, 4][i]}))}
      {[...Array(24)].map((_, i) => <Kisi ref={ks} x={-800 + (i % 6) * 100} y={-160 + Math.floor(i / 6) * 120} renk={MAVI} />)}
      <Txt ref={st} x={-550} y={330} fontFamily={SANS} fontWeight={900} fontSize={80} fill={KIRMIZI} text={() => `${Math.round(say())} / 24 yanıldı`} opacity={0} />
      <Damga ref={dm} x={455} y={230} metin="GERÇEĞİ SAHTE SANDI" boy={46} aci={-6} /></>);
    yield* gec(6, r);
    yield* until(K(6, 'gerçeği') - 0.1);
    yield* sequence(0.12, ...kartlar.map(k => k.scale(0.68, 0.4, easeOutBack)));
    yield* until(K(6, 'sordular') - 0.1);
    yield* balonAc(bl);
    yield* sequence(0.03, ...ks.map(k => k.scale(1, 0.25, easeOutBack)));
    yield* until(K(6, 'Yirmi') - 0.1);
    yield* all(st().opacity(1, 0.3), sequence(0.1, ...kartlar.map(k => k.y(-90, 0.15).to(-60, 0.15))));
    yield* until(K(6, 'beşi') - 0.1);
    yield* all(say(5, 0.8, easeOutCubic), sequence(0.12, ...yanlis.map(i => all(ks[i].childAs<Rect>(1).fill(KIRMIZI, 0.3), ks[i].scale(1.25, 0.2).to(1, 0.2)))));
    yield* until(K(6, 'yanlış') - 0.1);
    yield* all(kartlar[2].scale(0.85, 0.3, easeOutBack), kartlar[2].childAs<Rect>(0).stroke(KIRMIZI, 0.3), kartlar[2].childAs<Rect>(0).lineWidth(10, 0.3));
    yield* until(K(6, 'Gerçek') - 0.1);
    yield* damgaVur(dm);
  }

  // ---------- 7: neden? hafıza yeniden kurulur ----------
  {
    const r = yeniKok();
    const neden = createRef<Txt>(), kam = createRef<Node>(), x = createRef<Txt>(), parca = createRefArray<Rect>(), bl = createRef<Rect>(), bas = createRef<Txt>();
    const kisi = insan({x: -700, y: 330, s: 1.1, govde: PEMBE});
    const P9 = [[-110, -110], [0, -110], [110, -110], [-110, 0], [0, 0], [110, 0], [-110, 110], [0, 110], [110, 110]];
    const bos = [1, 5, 6];
    r().add(<><Txt ref={neden} y={-40} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={KIRMIZI} text="Neden?" scale={0} />
      <Txt ref={bas} y={-400} fontFamily={SERIF} fontWeight={700} fontSize={84} fill={MUREKKEP} text="Hafıza bir video kaydı değil" opacity={0} />
      <Node ref={kam} x={-420} y={0} scale={0}>
        <Rect width={300} height={200} radius={22} fill={'#3C3634'} />
        <Line points={[[150, -40], [260, -95], [260, 95], [150, 40]]} closed fill={'#3C3634'} />
        <Circle size={110} fill={'#5A6478'} stroke={KREM} lineWidth={8} />
        <Circle x={-110} y={-65} size={26} fill={KIRMIZI} />
      </Node>
      <Txt ref={x} x={-400} y={0} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text="✗" scale={0} />
      <Node x={420} y={0}>
        {P9.map(([px, py], i) => <Rect ref={parca} x={px * 2.2} y={py * 2.2} width={104} height={104} radius={10} fill={[MAVI, ALTIN, YESIL, PEMBE, MOR, ALTIN, YESIL, MAVI, PEMBE][i]} stroke={MUREKKEP} lineWidth={4} opacity={0} />)}
      </Node>
      {kisi.node}
      <Balon ref={bl} x={-330} y={-120} metin="“Oldu!”" boy={72} /></>);
    kisi.node.opacity(0);
    yield* gec(7, r);
    yield* neden().scale(1, 0.55, easeOutBack);
    yield* until(K(7, 'Hafıza') - 0.15);
    yield* all(neden().opacity(0, 0.3), bas().opacity(1, 0.4), pop(kam));
    yield* until(K(7, 'değil') - 0.1);
    yield* all(x().scale(1, 0.3, easeOutBack), kam().rotation(-6, 0.1).to(6, 0.1).to(0, 0.1));
    yield* until(K(7, 'Her') - 0.1);
    yield* all(kam().opacity(0, 0.3), x().opacity(0, 0.3), bas().opacity(0, 0.3));
    bas().text('Her seferinde yeniden kurulur');
    yield* all(bas().opacity(1, 0.3),
      sequence(0.12, ...parca.filter((_, i) => !bos.includes(i)).map((p, j) => all(p.opacity(1, 0.2), p.position([P9[parca.indexOf(p)][0], P9[parca.indexOf(p)][1]], 0.45, easeOutBack)))));
    yield* until(K(7, 'Güvendiğin') - 0.1);
    yield* all(kisi.node.opacity(1, 0.3), kisi.node.x(-620, 0.4));
    yield* until(K(7, '"Oldu"') - 0.15);
    yield* all(balonAc(bl), kisi.kolSag(-140, 0.4));
    yield* until(K(7, 'boşlukları') - 0.1);
    for (const i of bos) parca[i].fill(KIRMIZI);
    yield* sequence(0.3, ...bos.map(i => all(parca[i].opacity(1, 0.2), parca[i].position([P9[i][0], P9[i][1]], 0.5, easeOutBack))));
    yield* sequence(0.1, ...bos.map(i => parca[i].rotation(8, 0.12).to(0, 0.12)));
  }

  // ---------- 8: ipucu: sahte anılar bulanık ----------
  {
    const r = yeniKok();
    const g = createRef<Node>(), s = createRef<Node>(), bul = createSignal(0), bars1 = createRefArray<Rect>(), bars2 = createRefArray<Rect>();
    r().add(<><Baslik metin="Bir ipucu vardı" />
      <Node ref={g} x={-420} y={-30} scale={0}>
        {ani({x: 0, y: 0, cizim: 0, s: 1.3})}
        <Txt y={240} fontFamily={SANS} fontWeight={800} fontSize={52} fill={YESIL} text="GERÇEK · net" />
      </Node>
      <Node ref={s} x={420} y={-30} scale={0}>
        <Node opacity={() => 1 - bul() * 0.55}>{ani({x: 0, y: 0, cizim: 3, s: 1.3})}</Node>
        {[...Array(5)].map((_, i) => <Rect y={-40 + i * 20 - 40} width={260} height={18} fill={KAGIT} opacity={() => bul() * 0.6} />)}
        <Txt y={240} fontFamily={SANS} fontWeight={800} fontSize={52} fill={KIRMIZI} text="SAHTE · bulanık" />
      </Node>
    </>);
    yield* gec(8, r);
    yield* pop(g);
    yield* until(K(8, 'Sahte') - 0.1);
    yield* pop(s);
    yield* until(K(8, 'bulanıktı') - 0.15);
    yield* all(bul(1, 0.8, easeInOutCubic), s().rotation(-2, 0.4).to(2, 0.4).to(0, 0.2));
    yield* until(K(8, 'İnsanlar') - 0.1);
    const k1 = createRef<Rect>(), k2 = createRef<Rect>();
    r().add(<>
      <Rect ref={k1} x={-650} y={330} offsetX={-1} width={0} height={36} radius={18} fill={YESIL} />
      <Rect ref={k2} x={190} y={330} offsetX={-1} width={0} height={36} radius={18} fill={KIRMIZI} opacity={0.7} /></>);
    yield* all(g().y(-60, 0.4), s().y(-60, 0.4));
    yield* until(K(8, 'çok') - 0.1);
    yield* all(k1().width(460, 1.0, easeOutCubic), k2().width(250, 1.0, easeOutCubic));
    yield* until(K(8, 'anlattı') - 0.1);
    yield* g().scale(1.08, 0.2).to(1, 0.25);
  }

  // ---------- 9: dünyayı sarstı ----------
  {
    const r = yeniKok();
    const kartlar = createRefArray<Rect>(), gav = createRef<Node>(), bas = createRef<Txt>();
    const ikon = (i: number) => i === 0
      ? <Node y={-60}><Line points={[[0, -70], [0, 60]]} stroke={MUREKKEP} lineWidth={10} /><Line points={[[-90, -50], [90, -50]]} stroke={MUREKKEP} lineWidth={10} />
          <Line points={[[-90, -50], [-120, 10], [-60, 10]]} closed fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
          <Line points={[[90, -50], [60, 10], [120, 10]]} closed fill={ALTIN} stroke={MUREKKEP} lineWidth={4} /><Rect y={65} width={110} height={18} fill={MUREKKEP} /></Node>
      : i === 1 ? <Node y={-60}><Circle y={-35} size={64} fill={KREM} stroke={MUREKKEP} lineWidth={5} /><Rect y={40} width={90} height={70} radius={20} fill={MAVI} stroke={MUREKKEP} lineWidth={5} />
          <Rect x={80} y={-60} width={80} height={50} radius={14} fill={KREM} stroke={MUREKKEP} lineWidth={4} /><Txt x={80} y={-60} fontFamily={SANS} fontWeight={900} fontSize={30} fill={KIRMIZI} text="!" /></Node>
      : <Node y={-60}><Rect y={30} width={190} height={50} radius={20} fill={MOR} stroke={MUREKKEP} lineWidth={5} /><Rect x={-80} y={-10} width={40} height={90} radius={14} fill={MOR} stroke={MUREKKEP} lineWidth={5} />
          <Circle x={40} y={-30} size={60} fill={KREM} stroke={MUREKKEP} lineWidth={4} /><Txt x={40} y={-30} fontFamily={SERIF} fontWeight={700} fontSize={36} fill={MUREKKEP} text="?" /></Node>;
    const veri: [string, string, string][] = [['Mahkemeler', ALTIN, 'Mahkemeler'], ['Tanık ifadeleri', MAVI, 'tanık'], ['Terapi anıları', MOR, 'terapide']];
    r().add(<><Baslik ref={bas} metin="Bu deney dünyayı sarstı" />
      {veri.map(([t, c], i) => <Kart ref={kartlar} x={-560 + i * 560} y={20} w={460} h={420} kenar={c} scale={0}>
        {ikon(i)}<Txt y={130} fontFamily={SERIF} fontWeight={700} fontSize={50} fill={MUREKKEP} text={t} /></Kart>)}
      <Node ref={gav} x={-150} y={-20} scale={0} rotation={-30}>
        <Rect width={260} height={90} radius={14} fill={TURUNCU} stroke={MUREKKEP} lineWidth={6} />
        <Rect y={120} width={40} height={200} radius={10} fill={TURUNCU} stroke={MUREKKEP} lineWidth={5} />
      </Node></>);
    yield* gec(9, r);
    yield* r().x(12, 0.05).to(-12, 0.05).to(8, 0.05).to(0, 0.05);
    for (let i = 0; i < 3; i++) { yield* until(K(9, veri[i][2]) - 0.1); yield* pop(kartlar[i]); }
    yield* until(K(9, 'Sahte') - 0.1);
    yield* sequence(0.12, ...kartlar.map(k => salla(k)));
    yield* until(K(9, 'Loftus') - 0.1);
    yield* all(...kartlar.map(k => k.opacity(0.12, 0.3)), bas().opacity(0, 0.3));
    bas().text('Loftus: mahkemede bilirkişi');
    const ad = insan({x: -450, y: 330, s: 1.2, govde: KIRMIZI});
    r().add(ad.node); ad.node.opacity(0);
    yield* all(bas().opacity(1, 0.3), ad.node.opacity(1, 0.3), pop(gav));
    yield* until(K(9, 'bilirkişi') - 0.1);
    yield* all(gav().rotation(10, 0.15).to(-30, 0.2), ad.kolSag(-140, 0.4));
    yield* gav().rotation(10, 0.15).to(-30, 0.2);
  }

  // ---------- 10: Ama dur! 2023 İrlanda ----------
  {
    const r = yeniKok();
    const d = createRef<Txt>(), d2 = createRef<Txt>();
    r().add(<><Txt ref={d} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={170} fill={KIRMIZI} text="Ama dur!" scale={2} opacity={0} />
      <Txt ref={d2} y={110} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={80} fill={MUREKKEP} text="Hikâye burada bitmiyor…" opacity={0} /></>);
    yield* gec(10, r);
    yield* all(d().opacity(1, 0.15), d().scale(1, 0.35, easeOutBack), chain(waitFor(0.6), d2().opacity(1, 0.5)));
    yield* until(K(10, "2023'te") - 0.2);
    const k = yeniKok();
    const n = createSignal(0), b1 = createSignal(0), b2 = createSignal(0), yuks = createRef<Txt>(), sn = createRef<Txt>();
    const ks = createRefArray<Node>();
    k().add(<><Baslik metin="2023 · İrlanda: tekrar deneme" boy={76} />
      {[...Array(48)].map((_, i) => <Kisi ref={ks} x={-820 + (i % 8) * 74} y={-220 + Math.floor(i / 8) * 86} renk={YESIL} />)}
      <Txt x={-560} y={330} fontFamily={SANS} fontWeight={800} fontSize={64} fill={KIRMIZI} text={() => `${Math.round(n())} kişi`} />
      <Line points={[[60, 260], [860, 260]]} stroke={MUREKKEP} lineWidth={5} />
      <Rect x={270} y={260} offsetY={1} width={200} height={() => b1() * 12} fill={GRI} radius={[10, 10, 0, 0]} />
      <Rect x={650} y={260} offsetY={1} width={200} height={() => b2() * 12} fill={KIRMIZI} radius={[10, 10, 0, 0]} />
      <Txt x={270} y={() => 220 - b1() * 12} fontFamily={SANS} fontWeight={900} fontSize={60} fill={GRI} text={() => `%${Math.round(b1())}`} opacity={() => b1() > 0.5 ? 1 : 0} />
      <Txt x={650} y={() => 220 - b2() * 12} fontFamily={SANS} fontWeight={900} fontSize={70} fill={KIRMIZI} text={() => `%${Math.round(b2())}`} opacity={() => b2() > 0.5 ? 1 : 0} />
      <Txt x={270} y={310} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={GRI} text="1995" />
      <Txt ref={sn} x={650} y={310} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={KIRMIZI} text="2023" opacity={0} />
      <Txt ref={yuks} x={460} y={-300} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={56} fill={KIRMIZI} text="Orijinalden bile yüksek!" opacity={0} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* b1(25, 0.6, easeOutCubic);
    yield* until(K(10, 'yüz') - 0.1);
    yield* all(n(123, 1.4, linear), sequence(0.025, ...ks.map(x => x.scale(1, 0.2, easeOutBack))));
    yield* until(K(10, 'Sonuç') - 0.1);
    yield* sn().opacity(1, 0.3);
    yield* until(K(10, 'Yüzde') - 0.1);
    yield* b2(35, 1.0, easeOutCubic);
    yield* until(K(10, 'Orijinalden') - 0.1);
    yield* all(yuks().opacity(1, 0.3), yuks().scale(1.15, 0.2).to(1, 0.3));
  }

  // ---------- 11: 2025 yeniden inceleme ----------
  {
    const r = yeniKok();
    const sayfa = createRefArray<Rect>(), byt = createRef<Node>(), a1 = createRef<Txt>(), a2 = createRef<Txt>(), bas = createRef<Txt>();
    const b = insan({x: -760, y: 330, s: 1.0, govde: ALTIN}), c = insan({x: -560, y: 330, s: 1.0, govde: MAVI});
    r().add(<><Baslik ref={bas} metin="Başka uzmanlar inceledi" />
      {b.node}{c.node}
      <Txt ref={a1} x={-760} y={-50} fontFamily={SERIF} fontWeight={700} fontSize={36} fill={MUREKKEP} text="Bernice Andrews" opacity={0} />
      <Txt ref={a2} x={-560} y={-90} fontFamily={SERIF} fontWeight={700} fontSize={36} fill={MUREKKEP} text="Chris Brewin" opacity={0} />
      {[...Array(6)].map((_, i) => <Rect ref={sayfa} x={180 + i * 14} y={0 - i * 14} width={420} height={540} radius={8} fill={KREM} stroke={MUREKKEP} lineWidth={4} opacity={0}>
        {[...Array(8)].map((_, j) => <Line points={[[-160, -200 + j * 55], [[150, 120, 160, 90, 140, 160, 110, 60][j], -200 + j * 55]]} stroke={ACIK} lineWidth={8} />)}
      </Rect>)}
      <Node ref={byt} x={500} y={250} opacity={0}>
        <Circle size={170} stroke={ALTIN} lineWidth={14} fill={'rgba(255,255,255,0.35)'} />
        <Line points={[[60, 60], [140, 140]]} stroke={ALTIN} lineWidth={24} lineCap="round" />
      </Node></>);
    b.node.opacity(0); c.node.opacity(0);
    yield* gec(11, r);
    yield* sequence(0.1, ...sayfa.map(s => all(s.opacity(1, 0.25), chain(s.y(s.y() + 30, 0), s.y(s.y(), 0.3, easeOutBack)))));
    yield* until(K(11, "2025'te") - 0.1);
    yield* all(b.node.opacity(1, 0.3), c.node.opacity(1, 0.3), bas().opacity(0, 0.3));
    bas().text('2025 · bütün kayıtlar tek tek');
    yield* bas().opacity(1, 0.3);
    yield* until(K(11, 'Bernice') - 0.1);
    yield* all(a1().opacity(1, 0.3), b.kolSag(-80, 0.4));
    yield* until(K(11, 'Chris') - 0.1);
    yield* all(a2().opacity(1, 0.3), c.kolSol(80, 0.4));
    yield* until(K(11, 'tek') - 0.15);
    yield* all(byt().opacity(1, 0.2), chain(byt().position([300, -100], 0.5, easeInOutCubic), byt().position([480, 60], 0.5, easeInOutCubic), byt().position([280, 120], 0.5, easeInOutCubic)),
               sequence(0.25, ...sayfa.slice().reverse().slice(0, 4).map(s => all(s.x(s.x() + 900, 0.4, easeInCubic), s.rotation(25, 0.4)))));
    // altı parça
    yield* until(K(11, 'Hikâyenin') - 0.2);
    const k = yeniKok();
    const parcalar = ['5 yaş', 'kayboldu', 'ağladı', 'yaşlı kadın', 'aileye döndü', 'AVM'];
    const kutu = createRefArray<Rect>(), tik = createRefArray<Txt>(), sifir = createRef<Txt>();
    k().add(<><Baslik metin="Hikâyenin 6 parçası" />
      {parcalar.map((t, i) => <Kart ref={kutu} x={-560 + (i % 3) * 560} y={-170 + Math.floor(i / 3) * 210} w={480} h={150} scale={0}>
        <Txt x={-40} fontFamily={SANS} fontWeight={800} fontSize={48} fill={MUREKKEP} text={t} />
        <Txt ref={tik} x={180} fontFamily={SANS} fontWeight={900} fontSize={64} fill={YESIL} text="✓" opacity={0} />
      </Kart>)}
      <Txt ref={sifir} y={310} fontFamily={SANS} fontWeight={900} fontSize={88} fill={KIRMIZI} text="6/6 hatırlayan: 0 kişi" opacity={0} scale={0.6} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* sequence(0.1, ...kutu.map(x => pop(x, 0.35)));
    yield* until(K(11, 'hatırlayan') - 0.2);
    yield* sequence(0.15, ...[0, 2, 3].map(i => tik[i].opacity(1, 0.2)));
    yield* until(K(11, 'tek', 2) - 0.1);
    yield* all(sifir().opacity(1, 0.2), sifir().scale(1, 0.5, easeOutElastic), ...[1, 4, 5].map(i => kutu[i].stroke(KIRMIZI, 0.3)));
  }

  // ---------- 12: 43 → 5 ----------
  {
    const r = yeniKok();
    const ks = createRefArray<Node>(), n = createSignal(43), st = createRef<Txt>(), not = createRef<Txt>(), tera = createRef<Node>(), bas = createRef<Txt>();
    const kalan = [4, 13, 21, 30, 38];
    const kayip = [...Array(43)].map((_, i) => i).filter(i => i % 2 === 1 && !kalan.includes(i));
    r().add(<><Baslik ref={bas} metin="“Sahte anısı var” denenler" boy={76} />
      {[...Array(43)].map((_, i) => <Kisi ref={ks} x={-820 + (i % 11) * 100} y={-200 + Math.floor(i / 11) * 125} renk={KIRMIZI} />)}
      <Txt x={-800} y={-300} offsetX={-1} fontFamily={SANS} fontWeight={800} fontSize={44} fill={GRI} text="" />
      <Txt ref={not} x={-320} y={330} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={46} fill={GRI} text="◌ zaten bir kez kaybolmuştu" opacity={0} />
      <Txt ref={st} x={600} y={-20} fontFamily={SANS} fontWeight={900} fontSize={220} fill={KIRMIZI} text={() => String(Math.round(n()))} opacity={0} />
      <Txt x={600} y={120} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={50} fill={MUREKKEP} text="kişi" opacity={() => st().opacity()} />
      <Node ref={tera} x={600} y={-250} scale={0}>
        <Rect width={420} height={90} radius={45} fill={'#ECF5EE'} stroke={YESIL} lineWidth={5} />
        <Txt fontFamily={SANS} fontWeight={800} fontSize={40} fill={YESIL} text="gerçekten sahte anı" />
      </Node></>);
    yield* gec(12, r);
    yield* sequence(0.015, ...ks.map(k => k.scale(0.85, 0.2, easeOutBack)));
    yield* until(K(12, 'yarısı') - 0.1);
    yield* all(not().opacity(1, 0.3), sequence(0.03, ...kayip.map(i => all(ks[i].childAs<Rect>(1).fill(ACIK, 0.2), ks[i].opacity(0.45, 0.2)))));
    yield* until(K(12, 'kırk') - 0.1);
    yield* all(st().opacity(1, 0.3), st().scale(1.15, 0.2).to(1, 0.2));
    yield* until(K(12, 'beşi') - 0.15);
    yield* all(n(5, 1.0, easeInOutCubic), pop(tera), ...ks.map((k, i) => kalan.includes(i) ? k.scale(1.3, 0.4, easeOutBack) : k.opacity(0.15, 0.6)), not().opacity(0, 0.3));
    yield* until(K(12, 'Yani') - 0.1);
    yield* all(bas().opacity(0, 0.3), ...ks.map(k => k.opacity(0, 0.4)), st().opacity(0, 0.3), tera().opacity(0, 0.3));
    const v1 = createRef<Rect>(), v2 = createRef<Rect>();
    r().add(<><Kart ref={v1} x={-430} y={-40} w={640} h={160} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={60} fill={YESIL} text="Mümkün ✓" /></Kart>
      <Kart ref={v2} x={430} y={-40} w={640} h={160} fill={'#FDEEE8'} kenar={KIRMIZI} scale={0}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={56} fill={KIRMIZI} text="Ama kolay değil ✗" /></Kart></>);
    yield* pop(v1);
    yield* until(K(12, 'ama') - 0.1);
    yield* pop(v2);
    yield* salla(v2());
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
    const kisi = insan({x: -650, y: 330, s: 1.2, govde: MAVI});
    const bulut = createRef<Rect>(), net = createRef<Txt>(), soru = createRef<Txt>(), defter = createRef<Node>(), cz = createRefArray<Line>(), kayit = createRef<Node>();
    r().add(<>{dersBas(1, 'Anılarına körü körüne güvenme!')}{kisi.node}
      <Rect ref={bulut} x={-200} y={-120} width={420} height={300} radius={150} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        {ani({x: 0, y: 0, cizim: 1, s: 0.75, aci: 4})}
      </Rect>
      <Txt ref={net} x={-200} y={80} fontFamily={SANS} fontWeight={800} fontSize={44} fill={YESIL} text="“Çok net hatırlıyorum!”" opacity={0} />
      <Txt ref={soru} x={60} y={-220} fontFamily={SERIF} fontWeight={700} fontSize={160} fill={KIRMIZI} text="?" scale={0} />
      <Node ref={defter} x={460} y={20} scale={0}>
        <Rect width={360} height={440} radius={12} fill={KREM} stroke={MUREKKEP} lineWidth={5} />
        <Rect x={-180} width={24} height={440} fill={KIRMIZI} />
        {[...Array(5)].map((_, i) => <Line ref={cz} points={[[-130, -150 + i * 70], [[130, 100, 140, 80, 120][i], -150 + i * 70]]} stroke={MOR} lineWidth={6} end={0} />)}
      </Node>
      <Node ref={kayit} x={780} y={-160} scale={0}>
        <Rect width={150} height={110} radius={16} fill={'#3C3634'} />
        <Circle size={60} fill={'#5A6478'} stroke={KREM} lineWidth={6} />
      </Node></>);
    yield* gec(14, r);
    yield* all(pop(bulut), kisi.kolSag(-140, 0.5));
    yield* until(K(14, 'net') - 0.1);
    yield* net().opacity(1, 0.3);
    yield* until(K(14, 'kanıtlamaz') - 0.15);
    yield* all(soru().scale(1, 0.4, easeOutBack), bulut().rotation(-3, 0.15).to(3, 0.15).to(0, 0.15));
    yield* until(K(14, 'Önemli') - 0.1);
    yield* all(pop(defter), kisi.kolSag(-25, 0.3), soru().opacity(0, 0.3));
    yield* sequence(0.2, ...cz.map(c => c.end(1, 0.35, linear)));
    yield* until(K(14, 'kayıtlara') - 0.1);
    yield* all(pop(kayit), kayit().rotation(-8, 0.15).to(0, 0.2));
  }

  // ---------- 15: ders 2 ----------
  {
    const r = yeniKok();
    const a = insan({x: -640, y: 330, s: 1.2, govde: KIRMIZI}), b = insan({x: 620, y: 330, s: 1.2, govde: YESIL});
    const bl = createRef<Rect>(), bulut = createRef<Rect>(), araba = createRef<Node>(), govde = createRef<Rect>(), dm = createRef<Rect>();
    r().add(<>{dersBas(2, 'Sorularına dikkat et!')}{a.node}{b.node}
      <Balon ref={bl} x={-240} y={-190} metin={'“Orada kırmızı bir araba\nvardı, değil mi?”'} boy={46} />
      <Rect ref={bulut} x={460} y={-120} width={420} height={260} radius={130} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        <Node ref={araba} y={10}>
          <Rect ref={govde} y={10} width={240} height={70} radius={20} fill={MAVI} stroke={MUREKKEP} lineWidth={4} />
          <Rect y={-35} width={130} height={50} radius={14} fill={() => govde().fill()} stroke={MUREKKEP} lineWidth={4} />
          <Circle x={-70} y={48} size={46} fill={MUREKKEP} /><Circle x={70} y={48} size={46} fill={MUREKKEP} />
        </Node>
      </Rect>
      <Damga ref={dm} x={60} y={60} metin="ANI DEĞİŞTİ" boy={52} aci={-8} /></>);
    yield* gec(15, r);
    yield* until(K(15, '"Orada') - 0.1);
    yield* all(balonAc(bl), a.kolSag(-120, 0.4));
    yield* until(K(15, 'vardı') - 0.1);
    yield* all(pop(bulut), b.kolSol(140, 0.4));
    yield* until(K(15, 'yönlendiren') - 0.1);
    yield* all(araba().x(-30, 0.25).to(30, 0.25).to(0, 0.2));
    yield* until(K(15, 'anısını') - 0.1);
    yield* all(govde().fill(KIRMIZI, 0.6), araba().scale(1.12, 0.3).to(1, 0.3));
    yield* until(K(15, 'değiştirebilir') - 0.1);
    yield* damgaVur(dm);
  }

  // ---------- 16: ders 3 ----------
  {
    const r = yeniKok();
    const a = insan({x: -640, y: 330, s: 1.2, govde: MAVI}), b = insan({x: 640, y: 330, s: 1.2, govde: ALTIN});
    const bl = createRef<Rect>(), x = createRef<Txt>(), b1 = createRef<Rect>(), b2 = createRef<Rect>(), t1 = createRef<Txt>(), t2 = createRef<Txt>(), alt = createRef<Txt>();
    r().add(<>{dersBas(3, '“Ben eminim” deme!')}{a.node}{b.node}
      <Balon ref={bl} x={-260} y={-200} metin="“Ben eminim!”" boy={56} />
      <Txt ref={x} x={-260} y={-200} fontFamily={SANS} fontWeight={900} fontSize={200} fill={KIRMIZI} text="✗" scale={0} />
      <Rect ref={b1} x={-380} y={-40} width={360} height={220} radius={110} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        {ani({x: 0, y: 0, cizim: 0, s: 0.55, renk: '#DCE8F5'})}</Rect>
      <Rect ref={b2} x={380} y={-40} width={360} height={220} radius={110} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        {ani({x: 0, y: 0, cizim: 0, s: 0.55, renk: '#F8E3C8'})}</Rect>
      <Txt ref={t1} x={-380} y={130} fontFamily={SANS} fontWeight={900} fontSize={60} fill={YESIL} text="✓ dürüst" opacity={0} />
      <Txt ref={t2} x={380} y={130} fontFamily={SANS} fontWeight={900} fontSize={60} fill={YESIL} text="✓ dürüst" opacity={0} />
      <Txt ref={alt} y={-250} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={56} fill={MUREKKEP} text="Aynı olay, iki farklı anı" opacity={0} /></>);
    yield* gec(16, r);
    yield* until(K(16, '"Ben') - 0.1);
    yield* all(balonAc(bl), a.kolSol(150, 0.4), a.kolSag(-150, 0.4));
    yield* until(K(16, 'deme') - 0.1);
    yield* x().scale(1, 0.3, easeOutBack);
    yield* until(K(16, 'Aynı') - 0.1);
    yield* all(bl().opacity(0, 0.3), x().opacity(0, 0.3), a.kolSol(25, 0.3), a.kolSag(-25, 0.3), alt().opacity(1, 0.4));
    yield* all(pop(b1), chain(waitFor(0.3), pop(b2)), b.kolSol(120, 0.5));
    yield* until(K(16, 'İkiniz') - 0.1);
    yield* all(t1().opacity(1, 0.3), chain(waitFor(0.25), t2().opacity(1, 0.3)), a.kolSag(-120, 0.4), b.kolSol(25, 0.4));
    yield* until(K(16, 'dürüst') - 0.1);
    yield* all(t1().scale(1.15, 0.2).to(1, 0.2), t2().scale(1.15, 0.2).to(1, 0.2));
  }

  // ---------- 17: kapanış dersi ----------
  {
    const r = yeniKok();
    const t1 = createRef<Txt>(), t2 = createRef<Txt>(), cer = createRef<Rect>(), cz = createRefArray<Line>(), kalem = createRef<Node>();
    const yollar: [number, number][][] = [
      [[-260, 120], [-120, -40], [0, 60], [140, -100], [260, 120]],
      [...Array(13)].map((_, i) => [-170 + Math.cos(i * Math.PI / 6) * 55, -110 + Math.sin(i * Math.PI / 6) * 55] as [number, number]),
      [[-300, 130], [300, 130]],
      [[120, -150], [200, -150], [200, -90], [120, -90], [120, -150]],
    ];
    r().add(<>
      {[...Array(10)].map((_, i) => <Yildiz x={-800 + (i % 5) * 400} y={-200 + Math.floor(i / 5) * 420} s={30} c={i % 3 ? ALTIN : YESIL} />)}
      <Txt ref={t1} y={-380} fontFamily={SERIF} fontWeight={700} fontSize={80} fill={MUREKKEP} text="Hafıza geçmişin fotoğrafı değil…" opacity={0} />
      <Rect ref={cer} y={0} width={700} height={460} fill={KREM} stroke={MUREKKEP} lineWidth={10} />
      {yollar.map(y => <Line ref={cz} points={y} stroke={KIRMIZI} lineWidth={10} lineCap="round" lineJoin="round" end={0} />)}
      <Node ref={kalem} x={300} y={-200} rotation={30} opacity={0}>
        <Rect width={34} height={200} radius={6} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} offsetY={1} />
        <Line points={[[-17, 0], [0, 40], [17, 0]]} closed fill={TEN} stroke={MUREKKEP} lineWidth={4} />
      </Node>
      <Txt ref={t2} y={320} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={64} fill={ALTIN} text="…her hatırlayışta yeniden çizilen bir resimdir" opacity={0} /></>);
    yield* gec(17, r);
    yield* t1().opacity(1, 0.5);
    yield* until(K(17, 'her') - 0.2);
    yield* all(t2().opacity(1, 0.5), kalem().opacity(1, 0.3));
    for (let tur = 0; tur < 2; tur++) {
      for (const c of cz) {
        const pts = c.parsedPoints();
        kalem().position([pts[0].x, pts[0].y]);
        yield* all(c.end(1, 0.3, linear), kalem().position([pts[pts.length - 1].x, pts[pts.length - 1].y], 0.3, linear));
      }
      if (tur === 0) { yield* all(...cz.map(c => c.opacity(0, 0.2))); cz.forEach((c, i) => { c.end(0); c.opacity(1); c.stroke([MOR, YESIL, MAVI, ALTIN][i]); }); }
    }
  }

  // ---------- 18: sıradaki bölüm ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), cadir = createRefArray<Node>(), b1 = createRef<Node>(), b2 = createRef<Node>(), soru = createRef<Txt>();
    const sol = [0, 1, 2].map(i => insan({x: -760 + i * 130, y: 330, s: 0.7, govde: KIRMIZI}));
    const sag = [0, 1, 2].map(i => insan({x: 500 + i * 130, y: 330, s: 0.7, govde: MAVI}));
    r().add(<><Txt y={-430} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="SIRADAKİ BÖLÜM" />
      <Txt ref={bas} y={-330} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text="Bir yaz kampı…" />
      {[-560, 0, 560].map((x, i) => <Node ref={cadir} x={x} y={40} scale={0}>
        <Line points={[[-170, 120], [0, -110], [170, 120]]} closed fill={[YESIL, ALTIN, YESIL][i]} stroke={MUREKKEP} lineWidth={5} />
        <Line points={[[-40, 120], [0, 20], [40, 120]]} closed fill={MUREKKEP} />
      </Node>)}
      <Node ref={b1} x={-630} y={-190} scale={0}><Line points={[[0, 0], [0, 200]]} stroke={MUREKKEP} lineWidth={6} />
        <Line points={[[0, 0], [110, 35], [0, 70]]} closed fill={KIRMIZI} stroke={MUREKKEP} lineWidth={4} /></Node>
      <Node ref={b2} x={630} y={-190} scale={0}><Line points={[[0, 0], [0, 200]]} stroke={MUREKKEP} lineWidth={6} />
        <Line points={[[0, 0], [-110, 35], [0, 70]]} closed fill={MAVI} stroke={MUREKKEP} lineWidth={4} /></Node>
      {sol.map(s => s.node)}{sag.map(s => s.node)}
      <Txt ref={soru} x={0} y={-150} fontFamily={SERIF} fontWeight={700} fontSize={160} fill={KIRMIZI} text="?" scale={0} /></>);
    [...sol, ...sag].forEach(s => s.node.opacity(0));
    yield* gec(18, r);
    yield* sequence(0.15, ...cadir.map(c => c.scale(1, 0.4, easeOutBack)));
    yield* until(K(18, 'iki') - 0.1);
    yield* all(...sol.map(s => s.node.opacity(1, 0.3)), ...sag.map(s => s.node.opacity(1, 0.3)), pop(b1), pop(b2));
    yield* until(K(18, 'düşman') - 0.1);
    yield* all(...sol.map(s => all(s.node.x(s.node.x() + 160, 0.4, easeOutCubic), s.kolSag(-150, 0.3))),
               ...sag.map(s => all(s.node.x(s.node.x() - 160, 0.4, easeOutCubic), s.kolSol(150, 0.3))),
               b1().rotation(-8, 0.2).to(8, 0.2).to(0, 0.2), b2().rotation(8, 0.2).to(-8, 0.2).to(0, 0.2));
    yield* until(K(18, 'barışabildiler') - 0.1);
    yield* all(soru().scale(1, 0.4, easeOutBack), ...sol.map(s => s.kolSag(-25, 0.3)), ...sag.map(s => s.kolSol(25, 0.3)));
    yield* soru().rotation(12, 0.2).to(-12, 0.2).to(0, 0.2);
    yield* until(K(18, 'Robbers') - 0.1);
    yield* bas().opacity(0, 0.15);
    bas().text('Robbers Cave · Sherif');
    yield* all(bas().opacity(1, 0.2), bas().scale(1.12, 0.2).to(1, 0.3), soru().opacity(0, 0.3));
    yield loop(10, () => all(...sol.map(s => s.node.y(310, 0.25).to(330, 0.25)), ...sag.map(s => s.node.y(310, 0.25).to(330, 0.25))));
    yield* until(KEL[KEL.length - 1].e + 0.5);
  }
});
