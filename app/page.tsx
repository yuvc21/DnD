import Image from 'next/image';
import { Anton } from 'next/font/google';
import Arena from '@/components/home/Arena';
import { Reveal } from '@/components/seasons/ui';
import Portal from '@/components/home/Portal';

const anton = Anton({ weight: '400', subsets: ['latin'] });
// TODO: paste the real addresses; an empty one shows as "link coming soon"
const links = [
  { label: 'NITA Hoopers on Instagram', url: 'https://www.instagram.com/hoopers_nita/' },
  { label: 'Official page', url: '' },
];
const section = 'mx-auto max-w-3xl px-6 py-24 text-center';
const big = `${anton.className} uppercase text-5xl md:text-7xl`;

export default function HomePage() {
  return (
    <main className="relative isolate overflow-x-clip text-white">
      <Arena />
      <header className="flex items-center gap-3 p-4">
        <Image src="/assets/HoopersLogo.jpg" alt="" width={48} height={48} className="rounded-full" />
        <span className="font-semibold">Organized by NITA Hoopers</span>
      </header>
      <section className="flex flex-col items-center gap-6 px-6 pb-24 pt-6 text-center">
        <h1>
          <Image src="/assets/dnd-logo-trim.png" alt="Dunk ’n’ Drive" width={420} height={400} priority
            className="h-auto w-[min(420px,75vw)]" />
        </h1>
        <p className={`${anton.className} text-3xl uppercase text-[#8fc4ee] md:text-5xl`}>Dribbling the way to success</p>
      </section>
      <section className={section}>
        <Reveal>
          <h2 className={big}>Three on three</h2>
          <p className="mt-4 text-lg">The NIT Agartala league, dunk, drive and conquer the court!</p>
          <p className="mt-2 text-[#8fc4ee]">Mixed teams of girls and boys</p>
        </Reveal>
      </section>
      <Portal font={anton.className} />
      <footer className="border-t border-white/15 bg-[#05070f]/90 px-6 py-10 text-center">
        <p className={`${anton.className} text-2xl uppercase`}>NITA Hoopers</p>
        <p className="text-sm opacity-70">The Basketball Club of NIT Agartala</p>
        <div className="mt-4 flex flex-wrap justify-center gap-6">
          {links.map((l) => l.url
            ? <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="text-[#8fc4ee] underline">{l.label}</a>
            : <span key={l.label} className="opacity-50">{l.label} (link coming soon)</span>)}
        </div>
      </footer>
    </main>
  );
}
