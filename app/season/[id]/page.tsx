import { Poster, Reveal } from '@/components/seasons/ui';

export default async function SeasonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="mx-auto max-w-5xl px-4 pb-32">
      <section className="flex min-h-[85vh] flex-col items-center justify-center gap-8">
        <h1 className="text-6xl font-black uppercase md:text-8xl">Season {id}</h1>
        <Poster src={`/assets/season-${id}-poster.jpeg`} />
      </section>
      <Reveal>
        <p className="py-24 text-center text-4xl font-black uppercase">Dribbling the way to success</p>
      </Reveal>
    </main>
  );
}
