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

export default async function SeasonPage({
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
      <div className="flex flex-col md:flex-row gap-8 items-start max-w-6xl mx-auto">
        <Image
          src={season.poster}
          alt={`${season.name} Poster`}
          width={300}
          height={300}
          className="rounded-lg shadow-lg"
        />
        <div className="flex-1">
          <h1 className="text-4xl font-display font-bold mb-4">{season.name}</h1>
          <p className="text-lg opacity-90 mb-8">
            Select a section below to explore {season.name}.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href={`/season/${seasonId}/fixtures`}
              className="p-6 rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              <h2 className="text-xl font-bold mb-2">Fixtures</h2>
              <p className="text-sm opacity-80">View upcoming and past games</p>
            </a>
            <a
              href={`/season/${seasonId}/teams`}
              className="p-6 rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              <h2 className="text-xl font-bold mb-2">Teams</h2>
              <p className="text-sm opacity-80">View team rosters and details</p>
            </a>
            <a
              href={`/season/${seasonId}/scorecards`}
              className="p-6 rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              <h2 className="text-xl font-bold mb-2">Scorecards</h2>
              <p className="text-sm opacity-80">View game scores and stats</p>
            </a>
            <a
              href={`/season/${seasonId}/gallery`}
              className="p-6 rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              <h2 className="text-xl font-bold mb-2">Gallery</h2>
              <p className="text-sm opacity-80">View season photos and highlights</p>
            </a>
            <a
              href={`/season/${seasonId}/winners`}
              className="p-6 rounded-lg border border-white/20 hover:border-white/40 transition-colors"
            >
              <h2 className="text-xl font-bold mb-2">Winners</h2>
              <p className="text-sm opacity-80">View season champions and awards</p>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}