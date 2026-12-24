import { notFound } from 'next/navigation';
import Scene from '@/components/seasons/Scene';
import { Nav } from '@/components/seasons/ui';

export default async function SeasonLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id !== '1' && id !== '2') notFound();
  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-white">
      <Scene key={id} id={id === '1' ? 1 : 2} />
      <Nav id={id} />
      {children}
    </div>
  );
}
