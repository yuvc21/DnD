'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

const seasons = [
  { id: 1, poster: '/assets/season-1-poster.jpeg' },
  { id: 2, poster: '/assets/season-2-poster.jpeg' },
  { id: 3 },
];

export default function Portal({ font }: { font: string }) {
  const ref = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // styles are written straight to the element, at most once per frame, so scrolling never re-renders React
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phone = matchMedia('(pointer: coarse)').matches;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const r = ref.current!.getBoundingClientRect();
      const view = ref.current!.firstElementChild!.clientHeight; // steady while the address bar moves
      const p = still ? 1 : Math.min(1, Math.max(0, (view - r.top) / (r.height * 0.85)));
      const style = panel.current!.style;
      style.transform = `translateZ(0) scale(${0.2 + 0.8 * p})`;
      style.opacity = String(0.12 + 0.88 * p);
      // phones change the blur in 2px steps, so it is repainted far less often
      const blur = phone ? Math.round((1 - p) * 6) * 2 : (1 - p) * 14;
      const filter = blur > 0 ? `blur(${blur}px)` : 'none';
      if (style.filter !== filter) style.filter = filter;
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
    };
  }, []);
  return (
    <section ref={ref} className="h-[225svh] md:h-[260vh]">
      <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-4">
        <div
          className="w-full max-w-3xl rounded-3xl border border-white/25 bg-[#0b1330]/80 p-5 md:p-8"
          ref={panel}
          style={{ opacity: 0.12, transform: 'scale(0.2)' }}>
        <h2 className={`${font} mb-8 text-center text-4xl uppercase md:text-6xl`}>Pick a season</h2>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {seasons.map((s) => (
            <Link key={s.id} href={`/season/${s.id}`}
              className="relative block aspect-[3/4] overflow-hidden rounded-2xl border border-white/30 bg-[#101c3d] shadow-xl transition duration-500 hover:-translate-y-2 hover:border-[#ffd9a8] hover:shadow-[0_20px_50px_rgba(255,138,53,0.35),inset_0_1px_0_rgba(255,255,255,0.5)] active:scale-95 before:pointer-events-none before:absolute before:inset-0 before:z-10 before:bg-gradient-to-b before:from-white/20 before:via-transparent before:to-transparent before:opacity-0 before:transition-opacity hover:before:opacity-100 after:pointer-events-none after:absolute after:inset-y-0 after:-left-3/4 after:z-10 after:w-1/2 after:-skew-x-12 after:bg-gradient-to-r after:from-transparent after:via-white/35 after:to-transparent after:transition-all after:duration-700 hover:after:left-[130%]">
              {s.poster
                ? <Image src={s.poster} alt="" fill sizes="33vw" className="object-cover" />
                : <span className={`${font} absolute inset-0 grid place-items-center text-7xl text-[#8fc4ee]`}>?</span>}
              <span className={`${font} absolute inset-x-0 bottom-0 bg-[#070d1f]/90 py-2 text-center text-lg uppercase md:text-2xl`}>Season {s.id}</span>
            </Link>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
