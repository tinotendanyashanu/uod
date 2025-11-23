type InspirationItem = {
  title: string;
  room: string;
  imageUrl: string;
  tags: string[];
};

const INSPIRATION: InspirationItem[] = [
  {
    title: 'Marble waterfall island with brass detailing',
    room: 'Kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-0ef3c08c0632?auto=format&fit=crop&w=1200&q=80',
    tags: ['marble', 'brass', 'kitchen'],
  },
  {
    title: 'Soft neutral spa bathroom with stone vanity',
    room: 'Bathroom',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    tags: ['bathroom', 'spa', 'stone'],
  },
  {
    title: 'Layered bedroom lighting with warm metals',
    room: 'Bedroom',
    imageUrl: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80',
    tags: ['bedroom', 'lighting'],
  },
];

export const revalidate = 3600;

export default function InspirationPage() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Inspiration</p>
          <h1 className="font-display text-4xl text-ink-50">Rooms that feel like a retreat.</h1>
          <p className="text-ink-300">
            A small starting gallery of textures, lighting, and layouts. Swap the placeholder images with your Cloudinary
            library once your own shoots are ready.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {INSPIRATION.map((item) => (
            <figure key={item.title} className="overflow-hidden rounded-3xl border border-ink-800 bg-ink-900/40">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <figcaption className="space-y-2 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">{item.room}</p>
                <p className="text-sm text-ink-50">{item.title}</p>
                <div className="flex flex-wrap gap-2 text-[11px] text-ink-400">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-ink-700 px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
