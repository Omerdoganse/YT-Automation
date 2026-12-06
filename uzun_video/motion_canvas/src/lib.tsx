// BirAdım · Motion Canvas yardımcıları (ortak görsel dil)
import {Circle, Line, Node, Rect, Txt, Img, Layout} from '@motion-canvas/2d';
import {
  all, chain, createRef, delay, easeInOutCubic, easeOutBack, easeOutCubic, linear, sequence,
  useTime, waitFor, Reference, ThreadGenerator, Vector2,
} from '@motion-canvas/core';

export const R = {
  kagit: '#F5EFE4', kagit2: '#FCF9F0', murekkep: '#2B2A33', kirmizi: '#C8433A', altin: '#E8B04A',
  yesil: '#4E8B5F', gri: '#8A8478', acik: '#D8CFBE', mavi: '#A0AFCD', cocuk: '#F0C878', secili: '#FFD678',
  tahta: '#3C5046', pembe: '#C8A0AA', kahve: '#78645A',
};
export const SERIF = 'Caladea';
export const SANS = 'Inter';

/** Sahnenin başından beri geçen süreye göre mutlak zamana kadar bekler. */
export function* until(t: number): ThreadGenerator {
  const simdi = useTime();
  if (t > simdi + 1 / 60) yield* waitFor(t - simdi);
}

/** Metin. */
export function Yazi(p: {txt: string; x?: number; y?: number; boy?: number; renk?: string; font?: string;
  kalin?: number; italik?: boolean; refr?: Reference<Txt>; op?: number; hiza?: 'left' | 'center' | 'right'; satir?: number}) {
  return (
    <Txt ref={p.refr} text={p.txt} x={p.x ?? 0} y={p.y ?? 0} fontSize={p.boy ?? 60} fill={p.renk ?? R.murekkep}
         fontFamily={p.font ?? SERIF} fontWeight={p.kalin ?? 700} fontStyle={p.italik ? 'italic' : 'normal'}
         opacity={p.op ?? 1} textAlign={p.hiza ?? 'center'} lineHeight={p.satir ? `${p.satir}%` : '120%'} />
  );
}

/** Basit çizgi insan figürü. kollar: 'asagi' | 'ileri' | 'yukari' */
export function Kisi(p: {x?: number; y?: number; s?: number; renk?: string; kollar?: string; refr?: Reference<Node>;
  yildiz?: boolean; yildizRef?: Reference<Node>; op?: number}) {
  const s = p.s ?? 1;
  const k = p.kollar ?? 'asagi';
  const kol = k === 'ileri' ? [[-60, -170], [60, -210], [140, -230]] :
              k === 'yukari' ? [[-110, -320], [0, -210], [110, -320]] :
              [[-70, -110], [0, -210], [70, -110]];
  return (
    <Node ref={p.refr} x={p.x ?? 0} y={p.y ?? 0} scale={s} opacity={p.op ?? 1}>
      <Line points={[[-55, 0], [0, -120], [55, 0]]} stroke={R.murekkep} lineWidth={10} lineCap={'round'} lineJoin={'round'} />
      <Rect width={84} height={150} y={-185} radius={30} fill={p.renk ?? R.mavi} stroke={R.murekkep} lineWidth={7} />
      <Line points={kol as any} stroke={R.murekkep} lineWidth={10} lineCap={'round'} lineJoin={'round'} />
      <Circle size={92} y={-305} fill={'#FBE3CC'} stroke={R.murekkep} lineWidth={7} />
      <Circle size={10} x={-15} y={-310} fill={R.murekkep} />
      <Circle size={10} x={15} y={-310} fill={R.murekkep} />
      <Line points={[[-14, -285], [0, -278], [14, -285]]} stroke={R.murekkep} lineWidth={5} lineCap={'round'} />
      {p.yildiz ? <Node ref={p.yildizRef} y={-400} scale={0}>{Yildiz({r: 34})}</Node> : null}
    </Node>
  );
}

export function yildizNoktalari(r: number, ic = 0.45) {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * ic;
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  return pts;
}
export function Yildiz(p: {r?: number; x?: number; y?: number; renk?: string; refr?: Reference<Line>; s?: number}) {
  return <Line ref={p.refr} x={p.x ?? 0} y={p.y ?? 0} scale={p.s ?? 1} points={yildizNoktalari(p.r ?? 30)} closed
               fill={p.renk ?? R.altin} stroke={R.murekkep} lineWidth={5} lineJoin={'round'} />;
}

/** Gölgeli kâğıt kart. */
export function Kart(p: {w: number; h: number; x?: number; y?: number; renk?: string; kenar?: string; kw?: number;
  refr?: Reference<Rect>; children?: any; op?: number; s?: number; rot?: number}) {
  return (
    <Rect ref={p.refr} x={p.x ?? 0} y={p.y ?? 0} width={p.w} height={p.h} radius={22} fill={p.renk ?? R.kagit2}
          stroke={p.kenar ?? R.murekkep} lineWidth={p.kw ?? 6} shadowColor={'rgba(60,40,20,0.22)'}
          shadowOffset={[10, 12]} shadowBlur={0} opacity={p.op ?? 1} scale={p.s ?? 1} rotation={p.rot ?? 0}
          layout={false}>
      {p.children}
    </Rect>
  );
}

/** Mühür / damga. */
export function Damga(p: {txt: string; x?: number; y?: number; renk?: string; boy?: number; rot?: number; refr?: Reference<Rect>}) {
  const boy = p.boy ?? 70;
  return (
    <Rect ref={p.refr} x={p.x ?? 0} y={p.y ?? 0} rotation={p.rot ?? -10} scale={0} opacity={0}
          stroke={p.renk ?? R.kirmizi} lineWidth={9} radius={16} padding={[18, 34]} layout>
      <Txt text={p.txt} fontFamily={SANS} fontWeight={800} fontSize={boy} fill={p.renk ?? R.kirmizi} />
    </Rect>
  );
}

/** Kartın ve damganın "pat" diye gelişi. */
export function* pat(n: Node, sure = 0.45, hedef = 1) {
  n.scale(hedef * 1.8);
  n.opacity(0);
  yield* all(n.scale(hedef, sure, easeOutBack), n.opacity(1, sure * 0.6));
}
export function* belir(n: Node, sure = 0.5, dy = 40) {
  const y = n.y();
  n.y(y + dy);
  n.opacity(0);
  yield* all(n.y(y, sure, easeOutCubic), n.opacity(1, sure));
}
export function* buyu(n: Node, sure = 0.5, hedef = 1) {
  n.scale(0);
  n.opacity(1);
  yield* n.scale(hedef, sure, easeOutBack);
}

/** Sayacı yukarı say. */
export function* say(t: Txt, son: number, sure: number, on = '', arka = '') {
  const o = {v: 0};
  const bas = useTime();
  t.text(`${on}0${arka}`);
  while (useTime() - bas < sure) {
    const k = easeOutCubic(Math.min(1, (useTime() - bas) / sure));
    t.text(`${on}${Math.round(son * k)}${arka}`);
    yield;
  }
  t.text(`${on}${son}${arka}`);
}

/** Yazı makinesi efekti. */
export function* yaz(t: Txt, metin: string, sure: number) {
  const bas = useTime();
  while (useTime() - bas < sure) {
    const n = Math.round(metin.length * Math.min(1, (useTime() - bas) / sure));
    t.text(metin.slice(0, n));
    yield;
  }
  t.text(metin);
}

/** Kara tahta. */
export function Tahta(p: {w: number; h: number; x?: number; y?: number; refr?: Reference<Rect>; children?: any}) {
  return (
    <Rect ref={p.refr} x={p.x ?? 0} y={p.y ?? 0} width={p.w} height={p.h} fill={R.tahta} stroke={'#5A3E2B'}
          lineWidth={18} radius={6}>
      {p.children}
    </Rect>
  );
}

/** Çiçek: sap çizilir, sonra yapraklar açılır. */
export function Cicek(p: {x: number; y: number; s?: number; refr?: Reference<Node>; acik?: boolean}) {
  const s = p.s ?? 1;
  const yap = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    yap.push(<Circle size={52} x={Math.cos(a) * 34} y={Math.sin(a) * 34} fill={R.kirmizi} stroke={R.murekkep} lineWidth={4} />);
  }
  return (
    <Node ref={p.refr} x={p.x} y={p.y} scale={s}>
      <Line points={[[0, 0], [0, -170]]} stroke={R.yesil} lineWidth={9} lineCap={'round'} end={0} />
      <Circle size={[60, 30]} x={-30} y={-70} fill={R.yesil} scale={0} />
      <Node y={-210} scale={0}>
        {yap}
        <Circle size={44} fill={R.altin} stroke={R.murekkep} lineWidth={4} />
      </Node>
    </Node>
  );
}
export function* cicekAc(n: Node, sure = 1.2) {
  const [sap, yaprak, tac] = n.children() as any[];
  yield* chain(sap.end(1, sure * 0.5, easeOutCubic), all(yaprak.scale(1, sure * 0.25, easeOutBack),
    tac.scale(1, sure * 0.4, easeOutBack)));
}

/** Konuşma balonu. */
export function Balon(p: {txt: string; x: number; y: number; w?: number; h?: number; boy?: number; refr?: Reference<Node>; kuyruk?: 'sol' | 'sag'}) {
  const w = p.w ?? 560, h = p.h ?? 200;
  const kx = p.kuyruk === 'sag' ? w / 2 - 90 : -w / 2 + 90;
  return (
    <Node ref={p.refr} x={p.x} y={p.y} scale={0}>
      <Line points={[[kx - 30, h / 2 - 6], [kx - (p.kuyruk === 'sag' ? -40 : 40), h / 2 + 70], [kx + 30, h / 2 - 6]]}
            closed fill={'#FFFFFF'} stroke={R.murekkep} lineWidth={6} />
      <Rect width={w} height={h} radius={40} fill={'#FFFFFF'} stroke={R.murekkep} lineWidth={6} />
      <Rect width={80} height={14} y={h / 2 - 7} x={kx} fill={'#FFFFFF'} />
      <Txt text={p.txt} fontFamily={SERIF} fontStyle={'italic'} fontWeight={700} fontSize={p.boy ?? 50} fill={R.murekkep}
           textAlign={'center'} lineHeight={'120%'} />
    </Node>
  );
}

/** Başlık + kırmızı alt çizgi (çizilerek gelir). */
export function* baslikGel(t: Txt, cizgi: Line, sure = 0.6) {
  yield* all(belir(t, sure), delay(sure * 0.4, cizgi.end(1, sure, easeInOutCubic)));
}

export {all, chain, delay, sequence, waitFor, createRef, easeOutCubic, easeInOutCubic, easeOutBack, linear, Vector2};
