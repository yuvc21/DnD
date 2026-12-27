// glossy backdrop: the season's poster as soft colour, light sheen and a polished floor
const art = {
  1: ['/assets/season-1-poster.jpeg', '#ff8a35', '#2f8f9d'],
  2: ['/assets/season-2-poster.jpeg', '#e6246f', '#35d0c4'],
  3: ['/assets/dnd-logo-trim.png', '#ff8a35', '#8fc4ee'],
};

export default function Scene({ id }: { id: 1 | 2 | 3 }) {
  const [image, warm, cool] = art[id];
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh] overflow-hidden bg-[#05070f]">
      <div className="absolute -inset-24 bg-cover bg-center opacity-50 blur-2xl saturate-150 transform-gpu md:blur-3xl" style={{ backgroundImage: `url(${image})` }} />
      <div className="absolute inset-0" style={{
        background: `radial-gradient(60% 45% at 15% 10%, ${warm}66, transparent), radial-gradient(55% 45% at 90% 85%, ${cool}66, transparent), linear-gradient(115deg, transparent 30%, rgba(255,255,255,.09) 42%, transparent 50%, rgba(255,255,255,.05) 64%, transparent 72%), linear-gradient(to bottom, rgba(3,5,12,.35) 60%, rgba(255,255,255,.08) 72%, rgba(3,5,12,.85))`,
      }} />
    </div>
  );
}
