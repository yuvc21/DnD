import Image from 'next/image';
import Link from 'next/link';
import { Anton } from 'next/font/google';
import Arena from '@/components/home/Arena';

const anton = Anton({ weight: '400', subsets: ['latin'] });
const section = 'mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6';
const big = `${anton.className} uppercase leading-[0.9] text-6xl md:text-9xl`;
const seasons = [
  { id: 1, poster: '/assets/season-1-poster.jpeg', note: '27–29 March 2025' },
  { id: 2, poster: '/assets/season-2-poster.jpeg', note: '3v3 league' },
  { id: 3, note: 'Coming soon' },
];

export default function HomePage() {
  return (
    <main className="relative isolate overflow-x-clip bg-[#070d1f] text-white">
      <Arena />
      <header className="absolute inset-x-0 top-0 flex items-center gap-3 p-4">
        <Image src="/assets/HoopersLogo.jpg" alt="" width={48} height={48} className="rounded-full" />
        <span className="font-semibold">Organized by NITA Hoopers</span>
      </header>

      <section className={section}>
        <Image src="/assets/DnDLogo.jpg" alt="" width={180} height={180} priority
          className="mb-4 mix-blend-lighten" />
        <h1 className={big}>Dunk ’n’<br />Drive</h1>
        <p className="mt-4 text-xl text-[#8fc4ee] md:text-2xl">Dribbling the way to success</p>
      </section>

      <section className={`${section} items-end text-right`}>
        <h2 className={big}>Three<br />on three</h2>
        <p className="mt-4 max-w-sm text-lg">The NIT Agartala league, with separate boys’ and girls’ competitions.</p>
      </section>

      <section className={section}>
        <h2 className={`${big} text-[#ff8a35]`}>Take it<br />to the rim</h2>
      </section>

      <section className={section}>
        <h2 className={`${big} mb-10`}>Pick a season</h2>
        <div className="grid gap-8 pb-16 sm:grid-cols-3 [perspective:1200px]">
          {seasons.map((s) => (
            <Link key={s.id} href={`/season/${s.id}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border-2 border-[#8fc4ee]/40 bg-[#101c3d] shadow-2xl transition duration-300 [transform-style:preserve-3d] hover:border-[#ff8a35] hover:[transform:rotateY(-12deg)_rotateX(6deg)_scale(1.05)] active:scale-95">
              {s.poster ? (
                <Image src={s.poster} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
              ) : (
                <span className={`${anton.className} absolute inset-0 grid place-items-center text-9xl text-[#8fc4ee] group-hover:animate-bounce`}>?</span>
              )}
              <span className="absolute inset-x-0 bottom-0 bg-[#070d1f]/90 p-4">
                <span className={`${anton.className} block text-3xl uppercase`}>Season {s.id}</span>
                <span className="text-sm text-[#8fc4ee]">{s.note}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
