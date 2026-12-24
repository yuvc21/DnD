import Link from 'next/link';
import Scene from '@/components/seasons/Scene';

export default function SeasonThree() {
  return (
    <main className="relative isolate grid min-h-screen place-content-center gap-6 p-4 text-center text-white">
      <Scene id={3} />
      <h1 className="animate-pulse text-7xl font-black uppercase md:text-9xl">Season 3</h1>
      <p className="text-2xl text-[#8fc4ee]">Coming soon</p>
      <Link href="/" className="underline">Back home</Link>
    </main>
  );
}
