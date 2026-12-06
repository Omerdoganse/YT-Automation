// Bölüm 8 · Bilişsel Çelişki — Motion Canvas sahneleri (BirAdım kiti: ../lib)
import {makeScene2D, Txt, Rect, Circle, Line, Node} from '@motion-canvas/2d';
import {all, chain, createRef, createRefArray, createSignal, easeOutBack, easeOutCubic, easeInOutCubic, easeOutElastic,
        linear, sequence, waitFor, loop, Reference} from '@motion-canvas/core';
import {KAGIT, MUREKKEP, KIRMIZI, ALTIN, YESIL, GRI, ACIK, KREM, TEN, SERIF, SANS, K, P, until, zemin, insan, Balon, balonAc,
        Kart, Damga, damgaVur, baslikKarti, altyazi, gecis, Yildiz} from './lib';

const OGRENCI = '#C8E1CD', BEYAZ = '#FFFFFF', OYUNCU = '#E1BEC8', TAHTA = '#8C6446';
const Baslik = (p: {y?: number, metin: string, renk?: string, boy?: number, ref?: any}) =>
  <Txt ref={p.ref} y={p.y ?? -400} fontFamily={SERIF} fontWeight={700} fontSize={p.boy ?? 84} fill={p.renk ?? MUREKKEP} text={p.metin} />;
const Para = (p: {x: number, y: number, metin: string, renk: string, zemin: string, w?: number, h?: number, ref?: any, scale?: number}) =>
  <Kart ref={p.ref} x={p.x} y={p.y} w={p.w ?? 300} h={p.h ?? 190} fill={p.zemin} kenar={p.renk} scale={p.scale ?? 1}>
    <Txt fontFamily={SANS} fontWeight={800} fontSize={(p.h ?? 190) * 0.45} fill={p.renk} text={p.metin} />
  </Kart>;
const pop = (r: any, s = 0.45) => (typeof r === 'function' ? r() : r).scale(1, s, easeOutBack);
function dersBas(n: number, metin: string) {
  return <Node>
    <Circle x={-780} y={-370} size={110} fill={KIRMIZI} />
    <Txt x={-780} y={-366} fontFamily={SERIF} fontWeight={700} fontSize={80} fill={BEYAZ} text={String(n)} />
    <Txt x={-700} y={-370} offsetX={-1} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={MUREKKEP} text={metin} />
  </Node>;
}

export default makeScene2D(function* (view) {
  zemin(view);
  yield altyazi(view);
  const kok = createRefArray<Node>();
  const yeniKok = () => { const r = createRef<Node>(); view.add(<Node ref={r} opacity={0} />); return r; };
  let onceki: Reference<Node> | null = null;
  function* gec(p: number, r: Reference<Node>) { yield* until(P(p) - 0.3); yield* gecis(onceki, r); onceki = r; }

  // ---------- 0: kanca ----------
  {
    const r = yeniKok();
    const ad = insan({x: -560, y: 330, s: 1.25, govde: OGRENCI});
    const makara = createRefArray<Circle>();
    const z = createRef<Txt>();
    r().add(<>
      <Baslik metin="Dünyanın en sıkıcı işi…" />
      {ad.node}
      <Txt ref={z} x={-470} y={-90} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={56} fill={GRI} text="z z z" opacity={0} />
      <Rect x={60} y={120} width={560} height={230} radius={14} fill={TAHTA} stroke={MUREKKEP} lineWidth={5} />
      {[...Array(12)].map((_, i) => <Circle ref={makara} x={-150 + (i % 6) * 84} y={70 + Math.floor(i / 6) * 100} size={64} fill={'#EBE1CD'} stroke={MUREKKEP} lineWidth={4} scale={0} />)}
    </>);
    yield* gecis(null, r); onceki = r;
    yield* all(sequence(0.12, ...makara.map(m => m.scale(1, 0.35, easeOutBack))),
               chain(waitFor(0.8), all(z().opacity(1, 0.5), z().y(-130, 1.5))), ad.kolSag(-70, 0.6).to(-25, 0.6));
    yield* until(K(0, 'Peki') - 0.2);
    const k = yeniKok();
    const c1 = createRef<Rect>(), c2 = createRef<Rect>(), soru = createRef<Txt>();
    k().add(<>
      <Baslik metin="Kim kendi yalanına inanır?" renk={KIRMIZI} />
      <Para ref={c1} x={-420} y={0} metin="1 $" renk={YESIL} zemin={'#ECF5EE'} scale={0} />
      <Para ref={c2} x={420} y={0} metin="20 $" renk={ALTIN} zemin={'#FFF4DC'} scale={0} />
      <Txt ref={soru} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={KIRMIZI} text="?" scale={0} />
    </>);
    yield* gecis(onceki, k); onceki = k;
    yield* all(pop(c1), chain(waitFor(0.6), pop(c2)), chain(waitFor(1.2), soru().scale(1, 0.6, easeOutElastic)));
    yield* loop(3, () => soru().rotation(10, 0.25).to(-10, 0.25).to(0, 0.2));
    yield* until(K(0, 'Cevap') - 0.2);
    const b = yeniKok();
    b().add(<Node />);
    yield* gecis(onceki, b); onceki = b;
    const ad2 = insan({x: -330, y: 250, s: 1.0, govde: OGRENCI});
    const bl = createRef<Rect>(), d1 = createRef<Rect>(), d2 = createRef<Rect>();
    b().add(<>{ad2.node}<Balon ref={bl} x={-60} y={-150} metin="“Çok eğlenceliydi!”" />
      <Para ref={d1} x={330} y={110} metin="1 $" renk={YESIL} zemin={'#ECF5EE'} w={220} h={140} scale={0} />
      <Para ref={d2} x={590} y={110} metin="20 $" renk={ALTIN} zemin={'#FFF4DC'} w={220} h={140} scale={0} /></>);
    yield* all(baslikKarti(b(), 8, 'Bilişsel Çelişki', 'Leon Festinger & James Carlsmith · 1959'),
               chain(waitFor(0.4), balonAc(bl)), chain(waitFor(0.8), pop(d1)), chain(waitFor(1.0), pop(d2)));
  }

  // ---------- 1: 1959 Stanford ----------
  {
    const r = yeniKok();
    const yil = createSignal(1900);
    const yt = createRef<Txt>();
    r().add(<>
      <Baslik metin="Stanford Üniversitesi" />
      <Txt ref={yt} y={20} fontFamily={SANS} fontWeight={900} fontSize={300} fill={KIRMIZI} text={() => String(Math.round(yil()))} />
    </>);
    yield* gec(1, r);
    yield* yil(1959, 1.2, easeOutCubic);
    yield* until(K(1, 'Psikolog') - 0.2);
    yield* all(yt().scale(0.35, 0.6, easeInOutCubic), yt().position([-640, -260], 0.6, easeInOutCubic));
    const f = insan({x: -680, y: 320, s: 1.1, govde: BEYAZ}), c = insan({x: -330, y: 320, s: 1.1, govde: BEYAZ});
    const ad1 = createRef<Txt>(), ad2 = createRef<Txt>();
    r().add(<>{f.node}{c.node}
      <Txt ref={ad1} x={-680} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text="Leon Festinger" opacity={0} />
      <Txt ref={ad2} x={-330} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={40} fill={MUREKKEP} text="James Carlsmith" opacity={0} /></>);
    yield* all(ad1().opacity(1, 0.4), chain(waitFor(0.8), ad2().opacity(1, 0.4)), f.kolSag(-75, 0.5));
    yield* until(K(1, 'yetmiş') - 0.2);
    const ogr = createRefArray<Node>();
    r().add(<Node>{[...Array(71)].map((_, i) =>
      <Node ref={ogr} x={60 + (i % 12) * 66} y={-210 + Math.floor(i / 12) * 84} scale={0}>
        <Circle y={-20} size={24} fill={GRI} />
        <Rect y={10} width={32} height={32} radius={8} fill={OGRENCI} stroke={MUREKKEP} lineWidth={2} />
      </Node>)}</Node>);
    const sayi = createSignal(0);
    const st = createRef<Txt>();
    r().add(<Txt ref={st} x={420} y={-300} fontFamily={SANS} fontWeight={800} fontSize={52} fill={MUREKKEP} text={() => `${Math.round(sayi())} erkek öğrenci`} />);
    yield* all(sequence(0.018, ...ogr.map(o => o.scale(1, 0.25, easeOutBack))), sayi(71, 1.5, linear));
    yield* until(K(1, 'Deneyin') - 0.2);
    const kk = createRef<Rect>();
    r().add(<Kart ref={kk} x={420} y={330} w={760} h={90} scale={0}>
      <Txt fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={44} fill={MUREKKEP} text="Deneyin adı: “Performans ölçümü”" /></Kart>);
    yield* pop(kk);
  }

  // ---------- 2: sıkıcı işler ----------
  {
    const r = yeniKok();
    const makara = createRefArray<Circle>();
    const saat1 = createRef<Line>();
    r().add(<>
      <Baslik metin="Saf bir işkence!" renk={KIRMIZI} />
      <Rect x={-480} y={-60} width={560} height={230} radius={14} fill={TAHTA} stroke={MUREKKEP} lineWidth={5} />
      {[...Array(12)].map((_, i) => <Circle ref={makara} x={-690 + (i % 6) * 84} y={-110 + Math.floor(i / 6) * 100} size={64} fill={'#EBE1CD'} stroke={MUREKKEP} lineWidth={4} />)}
      <Txt x={-480} y={110} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={38} fill={GRI} text="diz, boşalt, yeniden diz" />
      <Circle x={-480} y={250} size={130} fill={KREM} stroke={MUREKKEP} lineWidth={7} />
      <Line ref={saat1} x={-480} y={250} points={[[0, 0], [0, -48]]} stroke={KIRMIZI} lineWidth={7} lineCap="round" />
      <Txt x={-480} y={360} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="30 dk" />
    </>);
    yield* gec(2, r);
    // makaraları boşalt / doldur + saat döner
    yield* all(saat1().rotation(360 * 3, 5.5, linear),
      chain(sequence(0.06, ...makara.map(m => m.opacity(0, 0.15))), sequence(0.06, ...makara.map(m => m.opacity(1, 0.15))),
            sequence(0.06, ...makara.map(m => m.opacity(0, 0.15))), sequence(0.06, ...makara.map(m => m.opacity(1, 0.15)))));
    yield* until(K(2, 'Sonra') - 0.2);
    const civi = createRefArray<Rect>();
    const saat2 = createRef<Line>();
    r().add(<>
      <Rect x={380} y={-40} width={600} height={460} radius={16} fill={TAHTA} stroke={MUREKKEP} lineWidth={6} />
      {[...Array(48)].map((_, i) => <Rect ref={civi} x={130 + (i % 8) * 72} y={-215 + Math.floor(i / 8) * 70} width={36} height={36} fill={'#EBE1CD'} stroke={MUREKKEP} lineWidth={3} />)}
      <Txt x={380} y={250} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={38} fill={GRI} text="48 çivi · her biri çeyrek tur" />
      <Circle x={820} y={250} size={130} fill={KREM} stroke={MUREKKEP} lineWidth={7} />
      <Line ref={saat2} x={820} y={250} points={[[0, 0], [0, -48]]} stroke={KIRMIZI} lineWidth={7} lineCap="round" />
      <Txt x={820} y={360} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="30 dk" />
    </>);
    yield* all(saat2().rotation(360 * 2, 4.5, linear), sequence(0.08, ...civi.map(c => all(c.rotation(45, 0.25, easeOutBack), c.fill(ALTIN, 0.25)))));
  }

  // ---------- 3: yalan iste ----------
  {
    const r = yeniKok();
    const ogr = insan({x: -420, y: 330, s: 1.3, govde: OGRENCI});
    const ara = insan({x: 120, y: 330, s: 1.3, govde: BEYAZ});
    const b1 = createRef<Rect>();
    r().add(<><Baslik metin="Asıl deney şimdi başlıyor" />{ogr.node}{ara.node}
      <Txt x={120} y={380} fontFamily={SANS} fontWeight={600} fontSize={34} fill={GRI} text="araştırmacı" />
      <Balon ref={b1} x={520} y={-170} metin={'“Bize bir iyilik\nyapar mısın?”'} /></>);
    yield* gec(3, r);
    yield* until(K(3, 'Araştırmacı') - 0.1);
    yield* all(balonAc(b1), ara.kolSag(-80, 0.4));
    yield* until(K(3, 'Dışarıda') - 0.2);
    const k = yeniKok();
    const o2 = insan({x: -460, y: 330, s: 1.3, govde: OGRENCI});
    const oy = insan({x: 520, y: 330, s: 1.3, govde: OYUNCU});
    const b2 = createRef<Rect>(), d1 = createRef<Rect>(), d2 = createRef<Rect>();
    k().add(<><Baslik metin="Dışarıda bekleyen kişiye…" />{o2.node}{oy.node}
      <Balon ref={b2} x={-170} y={-200} metin={'“Çok eğlenceli\nve ilginç!”'} boy={58} />
      <Damga ref={d1} x={-60} y={60} metin="YALAN" boy={64} aci={8} />
      <Damga ref={d2} x={520} y={-170} metin="OYUNCU" renk={MUREKKEP} boy={56} /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* all(o2.kolSag(-80, 0.4), chain(waitFor(0.3), balonAc(b2)));
    yield* until(K(3, 'Yani') - 0.05);
    yield* damgaVur(d1);
    yield* until(K(3, 'oyuncu') - 0.1);
    yield* all(damgaVur(d2), oy.node.rotation(-4, 0.15).to(4, 0.15).to(0, 0.15));
  }

  // ---------- 4: ödemeler ----------
  {
    const r = yeniKok();
    const p1 = createRef<Rect>(), p2 = createRef<Rect>(), p3 = createRef<Rect>();
    const e = createRefArray<Txt>();
    r().add(<><Baslik metin="Karşılığında…" />
      <Para ref={p1} x={-590} y={-20} metin="1 $" renk={YESIL} zemin={'#ECF5EE'} w={400} h={250} scale={0} />
      <Para ref={p2} x={0} y={-20} metin="20 $" renk={ALTIN} zemin={'#FFF4DC'} w={400} h={250} scale={0} />
      <Para ref={p3} x={590} y={-20} metin="0 $" renk={GRI} zemin={'#F5F2EC'} w={400} h={250} scale={0} />
      <Txt ref={e} x={-590} y={170} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text="bazılarına" opacity={0} />
      <Txt ref={e} x={0} y={170} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text="bazılarına · ciddi para!" opacity={0} />
      <Txt ref={e} x={590} y={170} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text="kontrol · yalan yok" opacity={0} /></>);
    yield* gec(4, r);
    yield* until(K(4, 'bazılarına') - 0.1);
    yield* all(pop(p1), e[0].opacity(1, 0.4));
    yield* until(K(4, 'Bazılarına') - 0.1);
    yield* all(pop(p2), e[1].opacity(1, 0.4));
    yield* until(K(4, 'ciddi') - 0.1);
    yield* p2().scale(1.15, 0.2).to(1, 0.3);
    yield* until(K(4, 'Bir') - 0.1);
    yield* all(pop(p3), e[2].opacity(1, 0.4));
  }

  // ---------- 5-6: ölçek ve sonuç ----------
  const X0 = -760, X1 = 760, OY = 40;
  const sx = (v: number) => X0 + (v + 5) * (X1 - X0) / 10;
  {
    const r = yeniKok();
    const soru = createRef<Txt>(), soru2 = createRef<Txt>(), olcek = createRef<Node>(), cizgi = createRef<Line>();
    const tikler = createRefArray<Node>(), uclar = createRefArray<Txt>();
    r().add(<>
      <Txt ref={soru} fontFamily={SERIF} fontWeight={700} fontStyle="italic" fontSize={92} fill={MUREKKEP} y={-260} text="" />
      <Txt ref={soru2} fontFamily={SERIF} fontWeight={700} fontStyle="italic" fontSize={92} fill={MUREKKEP} y={-150} text="" />
      <Node ref={olcek} y={OY}>
        <Line ref={cizgi} points={[[X0, 0], [X1, 0]]} stroke={MUREKKEP} lineWidth={6} end={0} lineCap="round" />
        {[...Array(11)].map((_, i) => { const v = i - 5; return <Node ref={tikler} x={sx(v)} opacity={0} scale={0.3}>
          <Line points={[[0, -18], [0, 18]]} stroke={MUREKKEP} lineWidth={4} />
          <Txt y={58} fontFamily={SANS} fontWeight={800} fontSize={38} text={(v > 0 ? '+' : '') + String(v).replace('-', '−')} fill={v < 0 ? KIRMIZI : v > 0 ? YESIL : MUREKKEP} />
        </Node>; })}
        <Txt ref={uclar} x={X0} y={128} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={38} fill={GRI} text="çok sıkıcı" opacity={0} />
        <Txt ref={uclar} x={X1} y={128} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={38} fill={GRI} text="çok zevkli" opacity={0} />
      </Node></>);
    yield* gec(5, r);
    yield* until(K(5, 'Bu') - 0.1);
    yield* soru().text('“Bu iş gerçekten', 0.6, linear);
    yield* soru2().text('ne kadar zevkliydi?”', 0.7, linear);
    yield* until(K(5, 'Eksi') - 0.15);
    yield* all(cizgi().end(1, 0.9, easeInOutCubic), sequence(0.07, ...tikler.map(t => all(t.opacity(1, 0.25), t.scale(1, 0.4, easeOutBack)))),
               chain(waitFor(0.6), all(...uclar.map(u => u.opacity(1, 0.4)))));
    // 6
    yield* until(P(6) - 0.1);
    const baslik = createRef<Txt>(), alt = createRef<Line>();
    r().add(<><Txt ref={baslik} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={KIRMIZI} y={-330} text="Sonuç: tam tersi!" opacity={0} scale={0.6} />
      <Line ref={alt} points={[[-360, -265], [360, -265]]} stroke={GRI} lineWidth={3} end={0} /></>);
    yield* all(soru().opacity(0, 0.35), soru2().opacity(0, 0.35),
               chain(waitFor(0.2), all(baslik().opacity(1, 0.35), baslik().scale(1, 0.6, easeOutElastic), alt().end(1, 0.6))));
    const isaret = (v: number, ad: string, renk: string, yukari: boolean) => {
      const n = createRef<Node>(), nokta = createRef<Circle>(), sap = createRef<Line>(), et = createRef<Txt>();
      olcek().add(<Node ref={n} x={sx(v)}>
        <Line ref={sap} points={[[0, yukari ? -30 : 30], [0, yukari ? -120 : 120]]} stroke={renk} lineWidth={6} end={0} />
        <Txt ref={et} y={yukari ? -165 : 168} fontFamily={SANS} fontWeight={800} fontSize={50} fill={renk} text={ad} opacity={0} />
        <Circle ref={nokta} size={38} fill={renk} stroke={MUREKKEP} lineWidth={3} y={-260} opacity={0} />
      </Node>);
      return {n, nokta, sap, et};
    };
    const dus = (m: any) => chain(all(m.nokta().opacity(1, 0.1), m.nokta().y(0, 0.55, easeOutBack)), all(m.sap().end(1, 0.3), m.et().opacity(1, 0.3)));
    const kontrol = isaret(-0.45, 'Kontrol', GRI, true), yirmi = isaret(-0.2, '20 $', ALTIN, false);
    yield* until(K(6, 'Yirmi') - 0.1);
    yield* all(dus(kontrol), chain(waitFor(0.5), dus(yirmi)));
    yield* until(K(6, 'neredeyse') - 0.1);
    const ayni = createRef<Txt>(), par = createRef<Line>();
    olcek().add(<><Line ref={par} points={[[sx(-0.45) - 26, 222], [sx(-0.45) - 26, 240], [sx(-0.2) + 26, 240], [sx(-0.2) + 26, 222]]} stroke={GRI} lineWidth={4} end={0} />
      <Txt ref={ayni} y={282} x={(sx(-0.45) + sx(-0.2)) / 2} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={42} fill={GRI} text="neredeyse aynı" opacity={0} /></>);
    yield* all(par().end(1, 0.5), ayni().opacity(1, 0.5));
    const bir = isaret(0, '1 $', YESIL, true);
    const sayac = createSignal(0); const sayi = createRef<Txt>();
    olcek().add(<Txt ref={sayi} y={-240} fontFamily={SANS} fontWeight={900} fontSize={72} fill={YESIL} opacity={0} text={() => '+' + sayac().toFixed(2).replace('.', ',')} />);
    yield* until(K(6, 'Ama') - 0.1);
    yield* all(bir.nokta().opacity(1, 0.1), bir.nokta().y(0, 0.5, easeOutBack));
    yield* until(K(6, 'İşi') - 0.1);
    sayi().x(() => bir.n().x());
    yield* all(bir.n().x(sx(1.35), 1.6, easeInOutCubic), sayac(1.35, 1.6, easeInOutCubic), sayi().opacity(1, 0.3), bir.sap().end(1, 0.4), bir.et().opacity(1, 0.4));
    yield* until(K(6, 'otuz') - 0.1);
    yield* chain(all(sayi().scale(1.35, 0.25, easeOutCubic), bir.nokta().scale(1.6, 0.25)), all(sayi().scale(1, 0.3), bir.nokta().scale(1, 0.3)));
  }

  // ---------- 7: neden / çelişki ----------
  {
    const r = yeniKok();
    const neden = createRef<Txt>(), bc = createRef<Txt>(), kafa = createRef<Circle>(), b1 = createRef<Rect>(), b2 = createRef<Rect>(), sim = createRef<Line>();
    r().add(<>
      <Txt ref={neden} fontFamily={SERIF} fontWeight={700} fontSize={220} fill={KIRMIZI} text="Neden?" scale={0} y={-40} />
      <Txt ref={bc} fontFamily={SERIF} fontWeight={700} fontSize={110} fill={KIRMIZI} text="Bilişsel Çelişki" y={-370} opacity={0} scale={0.7} />
      <Circle ref={kafa} size={340} y={60} fill={TEN} stroke={MUREKKEP} lineWidth={8} end={0} />
      <Balon ref={b1} x={-560} y={-160} metin="“Bu iş sıkıcıydı.”" />
      <Balon ref={b2} x={540} y={-160} metin="“Ben ona eğlenceli dedim.”" />
      <Line ref={sim} closed fill={KIRMIZI} stroke={MUREKKEP} lineWidth={3} y={-40} scale={0}
            points={[[0, 0], [60, 0], [30, 75], [82, 75], [-8, 195], [18, 105], [-30, 105]].map(([a, b]) => [a - 25, b - 100]) as any} />
    </>);
    yield* gec(7, r);
    yield* neden().scale(1, 0.55, easeOutBack);
    yield* until(K(7, 'bilişsel') - 0.15);
    yield* all(neden().opacity(0, 0.3), neden().scale(0.6, 0.3), chain(waitFor(0.15), all(bc().opacity(1, 0.35), bc().scale(1, 0.5, easeOutBack))));
    yield* until(K(7, 'Kafanda') - 0.1);
    yield* kafa().end(1, 0.8, easeInOutCubic);
    yield* until(K(7, '"Bu') - 0.1); yield* balonAc(b1);
    yield* until(K(7, '"Ben') - 0.1); yield* balonAc(b2);
    yield* all(sim().scale(1.3, 0.3, easeOutBack), kafa().stroke(KIRMIZI, 0.3));
    for (let i = 0; i < 4; i++) yield* all(b1().rotation(i % 2 ? -3 : 3, 0.06), b2().rotation(i % 2 ? 3 : -3, 0.06), sim().rotation(i % 2 ? -8 : 8, 0.06));
    yield* all(b1().rotation(0, 0.08), b2().rotation(0, 0.08), sim().rotation(0, 0.08));
  }

  // ---------- 8: bahane ----------
  {
    const r = yeniKok();
    const a = insan({x: -560, y: 330, s: 1.25, govde: OGRENCI}), b = insan({x: 640, y: 330, s: 1.25, govde: OGRENCI});
    const k1 = createRef<Rect>(), k2 = createRef<Rect>(), b1 = createRef<Rect>(), b2 = createRef<Rect>(), e1 = createRef<Txt>(), e2 = createRef<Txt>();
    r().add(<>{a.node}
      <Para ref={k1} x={-560} y={-330} metin="20 $" renk={ALTIN} zemin={'#FFF4DC'} w={240} h={140} />
      <Balon ref={b1} x={-160} y={-170} metin="“Para için yaptım.”" boy={48} />
      <Txt ref={e1} x={-560} y={380} fontFamily={SANS} fontWeight={600} fontSize={36} fill={YESIL} text="kolay bahane" opacity={0} /></>);
    yield* gec(8, r);
    yield* until(K(8, '"Para') - 0.1);
    yield* all(balonAc(b1), e1().opacity(1, 0.4), a.kolSol(60, 0.4), a.kolSag(-60, 0.4));
    yield* until(K(8, 'Ama') - 0.1);
    r().add(<>{b.node}
      <Para ref={k2} x={640} y={-330} metin="1 $" renk={YESIL} zemin={'#ECF5EE'} w={240} h={140} scale={0} />
      <Txt ref={e2} x={640} y={380} fontFamily={SANS} fontWeight={600} fontSize={36} fill={KIRMIZI} text="bahane yetmez" opacity={0} />
      <Balon ref={b2} x={230} y={-90} metin={'“Belki de iş o kadar\nkötü değildi…”'} boy={46} /></>);
    b.node.x(1100);
    yield* all(b.node.x(640, 0.7, easeOutCubic), pop(k2), e2().opacity(1, 0.4));
    yield* until(K(8, '"Belki') - 0.1);
    yield* all(balonAc(b2), b.kolSag(-150, 0.5));
  }

  // ---------- 9: her yerde ----------
  {
    const r = yeniKok();
    const kartlar = createRefArray<Rect>();
    const veri: [string, string][] = [['Sigarayı\nbırakamayan', KIRMIZI], ['Pahalı alışveriş,\npişmanlık', ALTIN], ['Hatasını kabul\nedemeyen', '#6E78A0']];
    r().add(<><Baslik metin="En çok anlatılan deneylerden biri" />
      {veri.map(([t, c], i) => <Kart ref={kartlar} x={-600 + i * 600} y={20} w={500} h={440} kenar={c} scale={0}>
        {i === 0 ? <Node y={-90}><Rect width={280} height={40} radius={8} fill={BEYAZ} stroke={MUREKKEP} lineWidth={4} /><Rect x={120} width={40} height={40} fill={ALTIN} /></Node>
          : i === 1 ? <Node y={-90}><Rect width={180} height={140} radius={14} fill={'#FFF4DC'} stroke={MUREKKEP} lineWidth={5} /><Txt fontFamily={SANS} fontWeight={800} fontSize={48} fill={ALTIN} text="$$$" /></Node>
          : <Txt y={-90} fontFamily={SANS} fontWeight={800} fontSize={120} fill={KIRMIZI} text="✗" />}
        <Txt y={110} fontFamily={SERIF} fontWeight={700} fontSize={46} fill={MUREKKEP} text={t} textAlign="center" />
      </Kart>)}</>);
    yield* gec(9, r);
    yield* until(K(9, 'Sigarayı') - 0.1); yield* pop(kartlar[0]);
    yield* until(K(9, 'pahalı') - 0.1); yield* pop(kartlar[1]);
    yield* until(K(9, 'hatasını') - 0.1); yield* pop(kartlar[2]);
  }

  // ---------- 10: Bem ----------
  {
    const r = yeniKok();
    const d = createRef<Txt>(), d2 = createRef<Txt>();
    r().add(<><Txt ref={d} y={-60} fontFamily={SERIF} fontWeight={700} fontSize={170} fill={KIRMIZI} text="Ama dur!" scale={2} opacity={0} />
      <Txt ref={d2} y={110} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={80} fill={MUREKKEP} text="Hikâye burada bitmiyor…" opacity={0} /></>);
    yield* gec(10, r);
    yield* all(d().opacity(1, 0.15), d().scale(1, 0.35, easeOutBack), chain(waitFor(0.6), d2().opacity(1, 0.5)));
    yield* until(K(10, "1967'de") - 0.2);
    const k = yeniKok();
    const bem = insan({x: -640, y: 330, s: 1.3, govde: BEYAZ});
    const kart = createRef<Rect>(), k1 = createRef<Rect>(), ok = createRef<Line>(), k2 = createRef<Rect>(), not = createRef<Txt>();
    k().add(<><Baslik metin="1967 · Daryl Bem: başka bir açıklama" boy={74} />{bem.node}
      <Txt x={-640} y={380} fontFamily={SANS} fontWeight={600} fontSize={34} fill={GRI} text="Daryl Bem" />
      <Kart ref={kart} x={250} y={-20} w={1000} h={360} scale={0}>
        <Txt y={-50} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={MUREKKEP} text="Belki kimse" />
        <Txt y={50} fontFamily={SERIF} fontWeight={700} fontSize={70} fill={KIRMIZI} text="rahatsızlık hissetmedi…" />
      </Kart></>);
    yield* gecis(onceki, k); onceki = k;
    yield* bem.kolSag(-80, 0.5);
    yield* until(K(10, 'Belki') - 0.1); yield* pop(kart);
    yield* until(K(10, 'İnsanlar') - 0.1);
    k().add(<><Kart ref={k1} x={-80} y={-40} w={500} h={260} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt y={-60} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={40} fill={GRI} text="Davranışım:" />
        <Txt y={20} fontFamily={SERIF} fontWeight={700} fontSize={38} fill={MUREKKEP} text="1 $'a “eğlenceli” dedim" /></Kart>
      <Line ref={ok} points={[[190, -40], [330, -40]]} stroke={MUREKKEP} lineWidth={8} endArrow end={0} />
      <Kart ref={k2} x={620} y={-40} w={500} h={260} fill={'#FFF4DC'} kenar={ALTIN} scale={0}>
        <Txt y={-60} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={40} fill={GRI} text="Sonuç:" />
        <Txt y={20} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={42} fill={MUREKKEP} text="“Demek ki sevmişim.”" /></Kart>
      <Txt ref={not} x={270} y={230} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={46} fill={GRI} text="kendi davranışına bakıp karar vermek" opacity={0} /></>);
    yield* all(kart().opacity(0, 0.3), pop(k1), chain(waitFor(0.5), ok().end(1, 0.4)), not().opacity(1, 0.5));
    yield* until(K(10, '"Bir') - 0.1); yield* pop(k2);
  }

  // ---------- 11: 2024 tekrar ----------
  {
    const r = yeniKok();
    const lab = createRefArray<Node>();
    const s1 = createSignal(0), s2 = createSignal(0), s3 = createSignal(0);
    const sayilar = createRef<Node>();
    r().add(<><Baslik metin="2024 · dev tekrar çalışması" />
      {[...Array(39)].map((_, i) => <Node ref={lab} x={-750 + (i % 13) * 125} y={-230 + Math.floor(i / 13) * 140} scale={0}>
        <Rect y={5} width={80} height={70} fill={BEYAZ} stroke={MUREKKEP} lineWidth={3} />
        <Line points={[[-50, -28], [0, -62], [50, -28]]} closed fill={'#A0AFCD'} stroke={MUREKKEP} lineWidth={3} />
        <Rect y={25} width={20} height={30} fill={GRI} />
      </Node>)}
      <Node ref={sayilar} opacity={0}>
        <Txt x={-530} y={230} fontFamily={SANS} fontWeight={800} fontSize={90} fill={KIRMIZI} text={() => String(Math.round(s1()))} />
        <Txt x={-530} y={310} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text="ülke" />
        <Txt x={0} y={230} fontFamily={SANS} fontWeight={800} fontSize={90} fill={KIRMIZI} text={() => String(Math.round(s2()))} />
        <Txt x={0} y={310} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text="laboratuvar" />
        <Txt x={530} y={230} fontFamily={SANS} fontWeight={800} fontSize={90} fill={KIRMIZI} text={() => '≈' + (Math.round(s3() / 100) * 100).toLocaleString('tr-TR')} />
        <Txt x={530} y={310} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text="kişi" />
      </Node></>);
    yield* gec(11, r);
    yield* until(K(11, 'On') - 0.1);
    yield* all(sequence(0.06, ...lab.map(l => l.scale(1, 0.3, easeOutBack))), sayilar().opacity(1, 0.3),
               s1(19, 1.0), chain(waitFor(0.6), s2(39, 1.2)), chain(waitFor(1.4), s3(5000, 1.5)));
    yield* until(K(11, 'Beklenen') - 0.1);
    const ort = createRef<Rect>(), bt = createRef<Txt>(), dmg = createRef<Rect>();
    r().add(<><Rect ref={ort} width={1920} height={1080} fill={'rgba(245,239,228,0.85)'} opacity={0} />
      <Txt ref={bt} y={-120} fontFamily={SERIF} fontWeight={700} fontSize={90} fill={MUREKKEP} text="Beklenen çelişki etkisi…" opacity={0} />
      <Damga ref={dmg} x={0} y={110} metin="ÇIKMADI" boy={150} aci={-6} /></>);
    yield* all(ort().opacity(1, 0.4), bt().opacity(1, 0.4));
    yield* until(K(11, 'çıkmadı') - 0.1);
    yield* damgaVur(dmg);
    yield* r().x(12, 0.05).to(-12, 0.05).to(8, 0.05).to(0, 0.05);
  }

  // ---------- 12: tek deneye güvenme ----------
  {
    const r = yeniKok();
    const kart = createRef<Rect>(), byt = createRef<Node>();
    r().add(<><Baslik metin="Tek bir ünlü deneye fazla güvenme" boy={76} />
      <Kart ref={kart} x={-250} y={0} w={520} h={460} fill={'#A0AFCD'}>
        <Txt fontFamily={SANS} fontWeight={800} fontSize={90} fill={BEYAZ} text={'ÜNLÜ\nDENEY'} textAlign="center" /></Kart>
      <Node ref={byt} x={500} y={-200}>
        <Circle size={300} stroke={MUREKKEP} lineWidth={16} />
        <Line points={[[100, 110], [260, 290]]} stroke={MUREKKEP} lineWidth={30} lineCap="round" />
        <Txt fontFamily={SERIF} fontWeight={700} fontSize={150} fill={KIRMIZI} text="?" />
      </Node></>);
    yield* gec(12, r);
    yield* byt().position([-200, -60], 1.2, easeInOutCubic).to([150, 60], 1.0, easeInOutCubic);
    yield* until(K(12, 'Ama') - 0.2);
    const k = yeniKok();
    const ad = insan({x: -520, y: 330, s: 1.35, govde: OGRENCI});
    const bulut = createRef<Rect>();
    k().add(<><Baslik metin="Ama kendimize hikâye anlatırız" />{ad.node}
      <Circle x={-420} y={-110} size={30} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
      <Circle x={-380} y={-170} size={46} fill={KREM} stroke={MUREKKEP} lineWidth={4} />
      <Rect ref={bulut} x={120} y={-210} width={760} height={240} radius={120} fill={KREM} stroke={MUREKKEP} lineWidth={5} scale={0}>
        <Txt fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={52} fill={MUREKKEP} text={'“Aslında ben bunu\nzaten istiyordum.”'} textAlign="center" />
      </Rect>
      <Txt x={300} y={250} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={42} fill={GRI} text="yaptığını haklı çıkarmak için düşünceni değiştirmek" /></>);
    yield* gecis(onceki, k); onceki = k;
    yield* pop(bulut, 0.6);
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
    const ad = insan({x: -560, y: 330, s: 1.3, govde: OGRENCI});
    const b = createRef<Rect>(), c1 = createRef<Node>(), c2 = createRef<Node>(), not = createRef<Txt>();
    r().add(<>{dersBas(1, '“Zaten seviyorum” demeden önce dur')}{ad.node}
      <Balon ref={b} x={-200} y={-210} metin="“Zaten seviyorum!”" boy={54} />
      <Node ref={c1} x={300} y={-20} scale={0}><Circle size={230} fill={KREM} stroke={ALTIN} lineWidth={8} /><Txt fontFamily={SANS} fontWeight={800} fontSize={52} fill={ALTIN} text="emek" /></Node>
      <Node ref={c2} x={600} y={-20} scale={0}><Circle size={230} fill={KREM} stroke={YESIL} lineWidth={8} /><Txt fontFamily={SANS} fontWeight={800} fontSize={52} fill={YESIL} text="para" /></Node>
      <Txt ref={not} x={450} y={190} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={42} fill={GRI} text="→ sırf bu yüzden savunuyor olabilirsin" opacity={0} /></>);
    yield* gec(14, r);
    yield* until(K(14, '"Zaten') - 0.1);
    yield* all(balonAc(b), ad.kolSol(150, 0.5), ad.kolSag(-150, 0.5));
    yield* until(K(14, 'emek') - 0.1); yield* pop(c1);
    yield* until(K(14, 'para') - 0.1); yield* pop(c2);
    yield* until(K(14, 'savunuyor') - 0.3); yield* not().opacity(1, 0.4);
  }

  // ---------- 15: ders 2 ----------
  {
    const r = yeniKok();
    const ad = insan({x: -460, y: 330, s: 1.4, govde: OGRENCI});
    const b = createRef<Rect>(), k = createRef<Rect>();
    r().add(<>{dersBas(2, 'Hatanı kabul etmek seni küçültmez')}{ad.node}
      <Balon ref={b} x={-100} y={-220} metin="“Yanılmışım.”" boy={66} />
      <Kart ref={k} x={520} y={80} w={600} h={210} fill={'#ECF5EE'} kenar={YESIL} scale={0}>
        <Txt y={-35} fontFamily={SERIF} fontWeight={700} fontSize={44} fill={MUREKKEP} text="kendini kandırmaktan" />
        <Txt y={35} fontFamily={SERIF} fontWeight={700} fontSize={54} fill={YESIL} text="çok daha ucuz" /></Kart></>);
    yield* gec(15, r);
    yield* until(K(15, '"Yanılmışım"') - 0.1);
    yield* all(balonAc(b), ad.kolSol(160, 0.5), ad.kolSag(-160, 0.5), ad.node.scale(1.08, 0.5));
    yield* until(K(15, 'kandırmaktan') - 0.2); yield* pop(k);
  }

  // ---------- 16: ders 3 ----------
  {
    const r = yeniKok();
    const basamak = createRefArray<Rect>();
    const ad = insan({x: -620, y: 360, s: 0.8, govde: OGRENCI});
    const t1 = createRef<Txt>(), t2 = createRef<Txt>(), t3 = createRef<Txt>();
    r().add(<>{dersBas(3, 'Küçük adımlar fikrini değiştirir')}
      {[...Array(6)].map((_, i) => <Rect ref={basamak} x={-620 + i * 160} y={360 - (i + 1) * 35} width={160} height={(i + 1) * 70} fill={i < 3 ? '#E6CD96' : ALTIN} stroke={MUREKKEP} lineWidth={4} scale={[1, 0]} offsetY={1} />)}
      {ad.node}
      <Txt ref={t1} x={560} y={-120} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={ALTIN} text="küçük davranış" opacity={0} />
      <Txt ref={t2} x={560} y={-40} fontFamily={SANS} fontWeight={800} fontSize={70} fill={MUREKKEP} text="↓" opacity={0} />
      <Txt ref={t3} x={560} y={50} fontFamily={SERIF} fontWeight={700} fontSize={52} fill={YESIL} text="zihin uyum sağlar" opacity={0} /></>);
    basamak.forEach((b, i) => b.y(360));
    ad.node.y(360 - 70);
    yield* gec(16, r);
    yield* sequence(0.15, ...basamak.map(b => b.scale([1, 1], 0.4, easeOutBack)));
    yield* until(K(16, 'İstediğin') - 0.1);
    yield* all(t1().opacity(1, 0.4), chain(...[1, 2, 3, 4, 5].map(i => ad.node.position([-620 + i * 160, 360 - (i + 1) * 70], 0.45, easeInOutCubic))));
    yield* until(K(16, 'Zihnin') - 0.1);
    yield* chain(t2().opacity(1, 0.3), t3().opacity(1, 0.4));
  }

  // ---------- 17: kapanış dersi ----------
  {
    const r = yeniKok();
    const k1 = createRef<Rect>(), k2 = createRef<Rect>(), ok = createRef<Line>(), alt = createRef<Txt>();
    r().add(<><Txt y={-260} fontFamily={SERIF} fontWeight={700} fontSize={84} fill={MUREKKEP} text={'Bazen düşüncelerimiz\ndavranışlarımızı değil…'} textAlign="center" />
      <Kart ref={k1} x={-450} y={80} w={520} h={180} kenar={KIRMIZI} scale={0}><Txt fontFamily={SANS} fontWeight={800} fontSize={64} fill={KIRMIZI} text="DAVRANIŞ" /></Kart>
      <Line ref={ok} points={[[-170, 80], [170, 80]]} stroke={MUREKKEP} lineWidth={10} endArrow end={0} />
      <Kart ref={k2} x={450} y={80} w={520} h={180} kenar={YESIL} scale={0}><Txt fontFamily={SANS} fontWeight={800} fontSize={64} fill={YESIL} text="DÜŞÜNCE" /></Kart>
      <Txt ref={alt} y={260} fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={54} fill={KIRMIZI} text="…davranışlarımız düşüncelerimizi belirler" opacity={0} /></>);
    yield* gec(17, r);
    yield* until(K(17, 'davranışlarımız', 1) - 0.1);
    yield* all(pop(k1), chain(waitFor(0.3), ok().end(1, 0.4)), chain(waitFor(0.6), pop(k2)), alt().opacity(1, 0.5));
  }

  // ---------- 18: sıradaki bölüm ----------
  {
    const r = yeniKok();
    const bas = createRef<Txt>(), top = createRef<Circle>(), gor = createRef<Node>();
    const oyuncular = [-640, -380, 380, 640].map((x, i) => insan({x, y: 330, s: 1.0, govde: i < 2 ? BEYAZ : '#5A5A5A'}));
    r().add(<><Txt y={-430} fontFamily={SANS} fontWeight={800} fontSize={44} fill={KIRMIZI} text="SIRADAKİ BÖLÜM" />
      <Txt ref={bas} y={-330} fontFamily={SERIF} fontWeight={700} fontSize={96} fill={MUREKKEP} text="Pasları say!" />
      {oyuncular.map(o => o.node)}
      <Circle ref={top} x={-640} y={40} size={56} fill={ALTIN} stroke={MUREKKEP} lineWidth={4} />
      <Node ref={gor} x={1250} y={330}>
        <Circle y={-195} size={220} fill={'#463C37'} />
        <Circle y={-330} size={130} fill={'#463C37'} />
        <Circle y={-320} size={70} fill={'#968278'} />
        <Line points={[[-100, -260], [-170, -60]]} stroke={'#463C37'} lineWidth={40} lineCap="round" />
        <Line points={[[100, -260], [170, -60]]} stroke={'#463C37'} lineWidth={40} lineCap="round" />
        <Line points={[[-50, -90], [-70, 0]]} stroke={'#463C37'} lineWidth={45} lineCap="round" />
        <Line points={[[50, -90], [70, 0]]} stroke={'#463C37'} lineWidth={45} lineCap="round" />
      </Node></>);
    yield* gec(18, r);
    const pas = function* () { yield* loop(6, () => chain(top().position([-380, 0], 0.4, easeInOutCubic), top().position([-640, 40], 0.4, easeInOutCubic))); };
    yield pas();
    yield* until(K(18, 'gorili') - 0.6);
    yield* gor().x(0, 1.4, easeInOutCubic);
    yield* until(K(18, 'Görünmez') - 0.1);
    yield* all(bas().text('Görünmez Goril', 0.01), bas().scale(1.15, 0.2).to(1, 0.3), gor().rotation(-5, 0.2).to(5, 0.2).to(0, 0.2));
    yield* waitFor(2.5);
  }
});
