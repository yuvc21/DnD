import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Reveal, Sections } from '@/components/seasons/ui';
import season1 from '@/lib/season-1.json';
import season2 from '@/lib/season-2.json';

type Sheet = { src: string; title: string; w: number; h: number };

const grid = (sheets: Sheet[]) => (
  <div className="mx-auto grid max-w-5xl items-start gap-8 px-4 md:grid-cols-2">
    {sheets.map((s) => (
      <Reveal key={s.src}>
        <figure>
          <a href={s.src} target="_blank" rel="noopener noreferrer">
            <Image src={s.src} alt={s.title} width={s.w} height={s.h} sizes="(min-width:768px) 480px, 100vw"
              className="h-auto w-full rounded-2xl shadow-2xl" />
          </a>
          <figcaption className="mt-2 text-center font-bold">{s.title}</figcaption>
        </figure>
      </Reveal>
    ))}
  </div>
);

const framed = (sheets: Sheet[]) => (
  <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-8 px-4">
    {sheets.map((s) => (
      <div key={s.src} className="w-full max-w-sm md:w-[calc(50%-1rem)]">
        <Reveal>
          <figure>
            <a href={s.src} target="_blank" rel="noopener noreferrer" className="block">
              <Image src={s.src} alt={s.title} width={s.w} height={s.h} sizes="384px"
                className="h-auto w-full rounded-2xl shadow-2xl" />
            </a>
            <figcaption className="mt-2 text-center">{s.title}</figcaption>
          </figure>
        </Reveal>
      </div>
    ))}
  </div>
);

const names = ['fixtures', 'scorecards', 'gallery', 'teams', 'winners', 'rules'];

export default async function SectionPage({ params }: { params: Promise<{ id: string; section: string }> }) {
  const { id, section } = await params;
  if (!names.includes(section) || (section === 'rules' && id !== '1')) notFound();
  const data: Partial<Record<string, Sheet[]>> = id === '1' ? season1 : season2;
  const sheets = data[section];
  return (
    <main className="pb-24">
      <h1 className="pb-8 pt-12 text-center text-5xl font-black uppercase md:text-6xl">{section}</h1>
      {section === 'rules' && (
        <p className="mx-auto mb-4 max-w-xl px-4 text-center text-lg">
          Teams are mixed. The girls play their match first: 12 minutes or first to 21 points.
        </p>
      )}
      {section === 'rules' && (
        <p className="mb-8 text-center">
          <a href="/assets/season-1/rulebook.pdf" download className="text-xl underline">Download the rulebook (PDF)</a>
        </p>
      )}
      {sheets ? (
        section === 'fixtures' && id === '1' ? framed(sheets) : grid(sheets)
      ) : (
        <Sections key={section} name={section} />
      )}
    </main>
  );
}
