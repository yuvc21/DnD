'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { sfx } from './sfx';

const btn = 'rounded-xl border-b-4 border-black/50 px-5 py-3 font-bold uppercase transition hover:-translate-y-1 hover:scale-105 active:translate-y-1 active:border-b-0';

export function Nav({ id }: { id: string }) {
  const path = usePathname();
  const [hearted, setHearted] = useState(false);
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    setHearted(localStorage.getItem(`heart-${id}`) === '1');
    setMuted(localStorage.getItem('muted') === '1');
  }, [id]);
  return (
    <nav className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3 p-4">
      <Link href="/" onClick={() => sfx('swish')} className={`${btn} bg-white/10`}>Home</Link>
      {['fixtures', 'scorecards', 'gallery', 'teams', 'winners'].map((s) => (
        <Link key={s} href={`/season/${id}/${s}`} onClick={() => sfx('bounce')}
          className={`${btn} ${path.endsWith(s) ? 'bg-white text-black' : 'bg-white/10'}`}>{s}</Link>
      ))}
      <button className={`${btn} bg-rose-600`} onClick={() => {
        sfx('heart'); setHearted(true); localStorage.setItem(`heart-${id}`, '1');
      }}>{hearted ? <span className="inline-block animate-bounce">❤️ Loved</span> : '🤍 Drop a heart'}</button>
      <button className={`${btn} bg-white/10`} onClick={() => {
        localStorage.setItem('muted', muted ? '0' : '1'); setMuted(!muted);
      }}>{muted ? 'Sound off' : 'Sound on'}</button>
    </nav>
  );
}

export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    o.observe(ref.current!);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className="[perspective:900px]">
      <div className={`transition duration-700 motion-reduce:!transform-none motion-reduce:!opacity-100 ${seen ? 'opacity-100' : 'opacity-0 [transform:rotateX(55deg)_translateY(80px)_scale(0.85)]'}`}>
        {children}
      </div>
    </div>
  );
}

export function Poster({ src }: { src: string }) {
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 25}deg) rotateX(${-y * 25}deg)`;
  };
  return (
    <div onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = '')}
      className="mx-auto w-full max-w-sm transition-transform duration-150">
      <Image src={src} alt="Season poster" width={600} height={900} priority
        className="h-auto w-full rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]" />
    </div>
  );
}

export function Sections({ name, split }: { name: string; split: boolean }) {
  const [who, setWho] = useState('Boys');
  return (
    <>
      {split && (
        <div className="flex justify-center gap-3">
          {['Boys', 'Girls'].map((g) => (
            <button key={g} onClick={() => { sfx('bounce'); setWho(g); }}
              className={`${btn} ${who === g ? 'bg-white text-black' : 'bg-white/10'}`}>{g}</button>
          ))}
        </div>
      )}
      <div key={who} className="mx-auto max-w-3xl space-y-24 px-4 py-24">
        {[1, 2, 3, 4].map((n) => (
          <Reveal key={n}>
            <div className="rounded-3xl border border-white/20 bg-black/40 p-12 text-center backdrop-blur">
              <p className="text-2xl font-bold capitalize">{split ? `${who} ` : ''}{name}</p>
              <p className="mt-2 opacity-70">Coming soon</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
