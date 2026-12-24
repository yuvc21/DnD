import Image from 'next/image';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <Image
        src="/assets/DnDLogo.jpg"
        alt="Dunk N Drive Logo"
        width={200}
        height={200}
        className="mb-8"
      />
      <h1 className="text-4xl font-display font-bold text-balance mb-8">
        Welcome to Dunk N Drive
      </h1>
      <p className="text-lg max-w-2xl text-center mb-12">
        Basketball season management platform. Select a season to view fixtures,
        teams, scorecards, gallery, and winners.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-lg">
        <a
          href="/season/1"
          className="px-6 py-3 bg-orange-DEFAULT text-white rounded-lg hover:bg-orange-dark transition-colors font-medium"
        >
          Season 1
        </a>
        <a
          href="/season/2"
          className="px-6 py-3 bg-season2-teal text-season2-headline rounded-lg hover:bg-season2-spotlight transition-colors font-medium"
        >
          Season 2
        </a>
        <a
          href="/season/3"
          className="px-6 py-3 bg-blue-DEFAULT text-white rounded-lg hover:bg-blue-dark transition-colors font-medium"
        >
          Season 3
        </a>
      </div>
    </main>
  );
}