import { notFound } from 'next/navigation';
import { Sections } from '@/components/seasons/ui';

const names = ['fixtures', 'scorecards', 'gallery', 'teams', 'winners'];

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!names.includes(section)) notFound();
  return (
    <main>
      <h1 className="pb-8 pt-12 text-center text-6xl font-black uppercase">{section}</h1>
      <Sections key={section} name={section} split={section !== 'gallery'} />
    </main>
  );
}
