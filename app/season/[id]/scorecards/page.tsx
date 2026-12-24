import { notFound } from 'next/navigation';
import Image from 'next/image';

const VALID_SEASONS = ['1', '2'];

const seasonConfig: Record<string, { theme: string; poster: string; name: string }> = {
  '1': {
    theme: 'season-1-theme',
    poster: '/assets/season-1-poster.jpeg',
    name: 'Season 1',
  },
  '2': {
    theme: 'season-2-theme',
    poster: '/assets/season-2-poster.jpeg',
    name: 'Season 2',
  },
};

export default async function ScorecardsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: seasonId } = await params;

  if (!VALID_SEASONS.includes(seasonId)) {
    notFound();
  }

  const season = seasonConfig[seasonId];

  return (
    <main className={`min-h-screen p-4 ${season.theme}`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Image
            src={season.poster}
            alt={`${season.name} Poster`}
            width={60}
            height={60}
            className="rounded"
          />
          <h1 className="text-3xl font-display font-bold">{season.name} — Scorecards</h1>
        </div>
        <p className="text-lg opacity-90 mb-8">
          Scorecards for {season.name} will be displayed here.
        </p>
        <div className="bg-white/5 rounded-lg p-6 border border-white/10">
          <p className="text-sm opacity-60">No scorecards available yet.</p>
        </div>
      </div>
    </main>
  );
}