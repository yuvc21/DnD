export default function Season3Page() {
  return (
    <main className="min-h-screen p-4 bg-season3-orange text-season3-navy">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block px-6 py-2 bg-season3-lightBlue text-season3-navy rounded-full font-bold mb-8">
          Coming Soon
        </div>
        <h1 className="text-5xl font-display font-bold mb-4">Season 3</h1>
        <p className="text-xl mb-8">
          Season 3 is coming soon. Stay tuned for fixtures, teams, scorecards,
          gallery, and winners.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
          <a
            href="/season/3/fixtures"
            className="px-6 py-3 bg-season3-navy text-white rounded-lg hover:bg-season3-orange transition-colors font-medium"
          >
            Fixtures
          </a>
          <a
            href="/season/3/teams"
            className="px-6 py-3 bg-season3-navy text-white rounded-lg hover:bg-season3-orange transition-colors font-medium"
          >
            Teams
          </a>
          <a
            href="/season/3/scorecards"
            className="px-6 py-3 bg-season3-navy text-white rounded-lg hover:bg-season3-orange transition-colors font-medium"
          >
            Scorecards
          </a>
          <a
            href="/season/3/gallery"
            className="px-6 py-3 bg-season3-navy text-white rounded-lg hover:bg-season3-orange transition-colors font-medium"
          >
            Gallery
          </a>
          <a
            href="/season/3/winners"
            className="px-6 py-3 bg-season3-navy text-white rounded-lg hover:bg-season3-orange transition-colors font-medium"
          >
            Winners
          </a>
        </div>
      </div>
    </main>
  );
}