// BirAdım · Motion Canvas ortak kiti. Bölüm sahneleri (src/bolum.tsx) bunu kullanır.
import {Txt, Rect, Circle, Line, Node, Img} from '@motion-canvas/2d';
import {all, chain, createRef, createSignal, easeOutBack, easeInOutCubic, waitFor, useTime, Reference} from '@motion-canvas/core';
import kel from './kelimeler.json';

export const KAGIT = '#F5EFE4', MUREKKEP = '#2B2420', KIRMIZI = '#C8372D', ALTIN = '#D69E34', YESIL = '#609170',
  GRI = '#8A7B6B', ACIK = '#E2D8C8', MAVI = '#A0AFCD', TEN = '#FAEBD7', KREM = '#FFFCF6';
export const SERIF = 'Caladea', SANS = 'Inter';
export type Kelime = {t: string, s: number, e: number, p: number};
export const KEL = kel as Kelime[];

/** p. paragraftaki (0'dan) `w` ile başlayan n. kelimenin başlangıç saniyesi. Bulamazsa hata verir. */
export function K(p: number, w: string, n = 0): number {
  const l = KEL.filter(k => k.p === p && k.t.startsWith(w));
  if (!l[n]) throw new Error(`K(${p}, "${w}", ${n}) bulunamadı`);
  return l[n].s;
}
/** p. paragrafın ilk kelimesinin başlangıcı */
export const P = (p: number) => KEL.find(k => k.p === p)!.s;
/** mutlak zamana kadar bekle (geçtiyse beklemez) */
export function* until(t: number) { const d = t - useTime(); if (d > 0) yield* waitFor(d); }

export const yildizNoktalar = (s: number) => [...Array(8)].map((_, i) => {
  const r = i % 2 ? s * 0.28 : s; const a = Math.PI / 2 + i * Math.PI / 4; return [r * Math.cos(a), -r * Math.sin(a)] as [number, number];
});
export const Yildiz = (p: {x: number, y: number, s: number, c: string, ref?: any}) =>
  <Line ref={p.ref} x={p.x} y={p.y} points={yildizNoktalar(p.s)} closed fill={p.c} />;

/** kâğıt zemin + köşe yıldızları + rozet */
export function zemin(view: any) {
  view.fill(KAGIT);
  view.add(<>
    <Yildiz x={-850} y={-400} s={20} c={ALTIN} /><Yildiz x={860} y={-360} s={16} c={YESIL} />
    <Yildiz x={-870} y={330} s={15} c={YESIL} /><Yildiz x={880} y={320} s={20} c={ALTIN} />
    <Img src="/rozet.png" height={76} x={-815} y={-468} />
  </>);
}

/** Basit el çizimi insan. y = ayak tabanı. kolSol/kolSag açıları (derece, 0 = aşağı) animasyonlu. */
export function insan(o: {x?: number, y?: number, s?: number, govde?: string, ref?: Reference<Node>}) {
  const s = o.s ?? 1, c = MUREKKEP, w = 6;
  const kolSol = createSignal(25), kolSag = createSignal(-25);
  const hb = 34 * s, basY = -250 * s, omuz = basY + hb + 14 * s, kalca = -105 * s, ky = omuz + 18 * s, kl = 105 * s;
  const kol = (a: () => number, yon: number) => () => [[0, ky], [yon * Math.sin(a() * Math.PI / 180) * -kl, ky + Math.cos(a() * Math.PI / 180) * kl]];
  const n = <Node ref={o.ref} x={o.x ?? 0} y={o.y ?? 0}>
    <Line points={[[0, kalca], [-38 * s, 0]]} stroke={c} lineWidth={w} lineCap="round" />
    <Line points={[[0, kalca], [38 * s, 0]]} stroke={c} lineWidth={w} lineCap="round" />
    {o.govde ? <Rect x={0} y={(omuz + kalca + 10 * s) / 2} width={80 * s} height={kalca + 10 * s - omuz} radius={22 * s} fill={o.govde} stroke={c} lineWidth={w} />
             : <Line points={[[0, omuz], [0, kalca]]} stroke={c} lineWidth={w} />}
    <Line points={kol(kolSol, 1) as any} stroke={c} lineWidth={w} lineCap="round" />
    <Line points={kol(kolSag, 1) as any} stroke={c} lineWidth={w} lineCap="round" />
    <Circle y={basY} size={hb * 2} fill={KAGIT} stroke={c} lineWidth={w} />
  </Node>;
  return {node: n, kolSol, kolSag};
}

/** Konuşma balonu: scale 0'dan açmak için `yield* balonAc(ref)` */
export const Balon = (p: {x: number, y: number, metin: string, ref: Reference<Rect>, boy?: number, renk?: string, italik?: boolean}) =>
  <Rect ref={p.ref} x={p.x} y={p.y} padding={[22, 30]} radius={26} fill={KREM} stroke={MUREKKEP} lineWidth={4} scale={0} layout direction="column" alignItems="center">
    {p.metin.split('\n').map(s => <Txt fontFamily={SERIF} fontWeight={700} fontStyle={p.italik === false ? 'normal' : 'italic'}
                                       fontSize={p.boy ?? 52} fill={p.renk ?? MUREKKEP} text={s} />)}
  </Rect>;
export const balonAc = (r: Reference<any>, sure = 0.45) => r().scale(1, sure, easeOutBack);

/** Kart (gölgeli yuvarlak dikdörtgen) */
export const Kart = (p: {x: number, y: number, w: number, h: number, fill?: string, kenar?: string, ref?: any, children?: any, opacity?: number, scale?: number}) =>
  <Rect ref={p.ref} x={p.x} y={p.y} width={p.w} height={p.h} radius={28} fill={p.fill ?? '#FCF9F3'} stroke={p.kenar ?? MUREKKEP} lineWidth={5}
        shadowColor={'rgba(120,100,80,0.35)'} shadowBlur={24} shadowOffset={[10, 14]} opacity={p.opacity ?? 1} scale={p.scale ?? 1}>{p.children}</Rect>;

/** Damga: büyükten küçüğe "çarparak" iner. ref ile oluştur, `yield* damgaVur(ref)` */
export const Damga = (p: {x: number, y: number, metin: string, ref: Reference<Rect>, renk?: string, boy?: number, aci?: number}) =>
  <Rect ref={p.ref} x={p.x} y={p.y} rotation={p.aci ?? -10} padding={[10, 28]} radius={14} stroke={p.renk ?? KIRMIZI} lineWidth={8} layout opacity={0} scale={2.4}>
    <Txt fontFamily={SANS} fontWeight={800} fontSize={p.boy ?? 60} fill={p.renk ?? KIRMIZI} text={p.metin} />
  </Rect>;
export const damgaVur = (r: Reference<any>) => all(r().opacity(1, 0.12), r().scale(1, 0.28, easeOutBack));

/** Bölüm başlık kartı */
export function* baslikKarti(view: any, no: number, konu: string, alt: string) {
  const a = createRef<Txt>(), b = createRef<Txt>(), c = createRef<Line>(), d = createRef<Txt>();
  view.add(<>
    <Txt ref={a} y={-420} fontFamily={SANS} fontWeight={800} fontSize={40} fill={KIRMIZI} text="PSİKOLOJİNİN EN ÜNLÜ DENEYLERİ" opacity={0} />
    <Txt ref={b} y={-335} fontFamily={SERIF} fontWeight={700} fontSize={92} fill={MUREKKEP} text={`Bölüm ${no} · ${konu}`} opacity={0} scale={0.85} />
    <Line ref={c} points={[[-380, -268], [380, -268]]} stroke={GRI} lineWidth={3} end={0} />
    <Txt ref={d} y={340} fontFamily={SERIF} fontStyle="italic" fontWeight={400} fontSize={44} fill={GRI} text={alt} opacity={0} />
  </>);
  yield* chain(a().opacity(1, 0.3), all(b().opacity(1, 0.4), b().scale(1, 0.5, easeOutBack), c().end(1, 0.6)), d().opacity(1, 0.4));
}

/** Kelime kelime altyazı ipliği: `yield altyazi(view)` ile başlat (yield*, değil!) */
export function* altyazi(view: any) {
  const w = KEL;
  const parcalar: number[][] = []; let cur: number[] = [];
  w.forEach((x, k) => {
    cur.push(k);
    const len = cur.map(j => w[j].t).join(' ').length;
    const parSonu = k + 1 < w.length && w[k + 1].p !== x.p;
    if (parSonu || /[.!?:]["”]?$/.test(x.t) || len > 34 || (x.t.endsWith(',') && len > 20)) { parcalar.push(cur); cur = []; }
  });
  if (cur.length) parcalar.push(cur);
  const kutu = createRef<Rect>();
  view.add(<Rect ref={kutu} y={432} padding={[14, 26]} radius={6} fill={'rgba(252,249,243,0.93)'} layout gap={16} opacity={0} />);
  for (let p = 0; p < parcalar.length; p++) {
    const c = parcalar[p];
    yield* until(w[c[0]].s - 0.08);
    kutu().removeChildren();
    const txts = c.map(j => <Txt fontFamily={SANS} fontWeight={600} fontSize={60} fill={MUREKKEP} text={w[j].t} />) as any[];
    txts.forEach(t => kutu().add(t));
    kutu().opacity(1);
    for (let n = 0; n < c.length; n++) {
      yield* until(w[c[n]].s);
      txts.forEach((t, i) => t.fill(i === n ? KIRMIZI : MUREKKEP));
    }
    const son = w[c[c.length - 1]].e + 0.25;
    const sonraki = p + 1 < parcalar.length ? w[parcalar[p + 1][0]].s - 0.09 : son;
    yield* until(Math.min(son, sonraki));
    if (p + 1 >= parcalar.length || sonraki > son) kutu().opacity(0);
  }
}

/** Sahne geçişi: eski kök düğümü kaydırıp söndürür, yenisini getirir */
export function* gecis(eski: Reference<Node> | null, yeni: Reference<Node>, sure = 0.45) {
  yeni().opacity(0); yeni().y(40);
  yield* all(eski ? eski().opacity(0, sure * 0.7) : waitFor(0), eski ? eski().y(-40, sure * 0.7) : waitFor(0),
             chain(waitFor(sure * 0.35), all(yeni().opacity(1, sure), yeni().y(0, sure, easeInOutCubic))));
  if (eski) eski().remove();
}
