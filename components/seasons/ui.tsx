'use client';
import Image from 'next/image';
import { Poppins } from 'next/font/google';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { sfx } from './sfx';

const poppins = Poppins({ weight: '600', subsets: ['latin'] });

// glossy pill: bright top half, soft glow, a shine that sweeps across on hover
const btn = `${poppins.className} relative overflow-hidden rounded-full border border-white/25 px-5 py-3 font-bold uppercase md:backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-10px_20px_rgba(0,0,0,0.25),0_8px_24px_rgba(0,0,0,0.45)] transition active:scale-95 before:absolute before:inset-x-3 before:top-0.5 before:h-2/5 before:rounded-full before:bg-gradient-to-b before:from-white/40 before:to-transparent after:absolute after:inset-y-0 after:-left-1/2 after:w-1/3 after:-skew-x-12 after:bg-white/30 after:blur-sm after:transition-all after:duration-700 hover:after:left-[130%]`;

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
      {['fixtures', 'scorecards', 'gallery', 'teams', 'winners', ...(id === '1' ? ['rules'] : [])].map((s) => (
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
    <div ref={ref}>
      <div className={`transition duration-700 motion-reduce:!transform-none motion-reduce:!opacity-100 ${seen ? 'opacity-100' : 'translate-y-10 opacity-0'}`}>
        {children}
      </div>
    </div>
  );
}

export function Poster({ src }: { src: string }) {
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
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
            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-white/20 via-white/5 to-white/10 p-12 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_24px_60px_rgba(0,0,0,0.5)] md:backdrop-blur-xl before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-gradient-to-b before:from-white/15 before:to-transparent">
              <p className="text-2xl font-bold capitalize">{split ? `${who} ` : ''}{name}</p>
              <p className="mt-2 opacity-70">Coming soon</p>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

// Boys shows the content; Girls stays empty until its sheets arrive
export function BoysGirls({ children }: { children: ReactNode }) {
  const [who, setWho] = useState('Boys');
  return (
    <>
      <div className="mb-8 flex justify-center gap-3">
        {['Boys', 'Girls'].map((g) => (
          <button key={g} onClick={() => { sfx('bounce'); setWho(g); }}
            className={`${btn} ${who === g ? 'bg-white text-black' : 'bg-white/10'}`}>{g}</button>
        ))}
      </div>
      {who === 'Boys' ? children : <p className="py-24 text-center text-2xl font-bold">Girls scorecards coming soon</p>}
    </>
  );
}
