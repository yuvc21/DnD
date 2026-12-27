// fixed background: the collage only
export default function Arena() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh]"
      style={{ background: 'linear-gradient(rgba(5,8,18,.72), rgba(5,8,18,.82)), url(/assets/collage-bg.jpg) center / cover no-repeat' }} />
  );
}
