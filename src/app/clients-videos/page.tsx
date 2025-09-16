import { WavyBackground } from "@/components/ui/wavy-background";

export default function ClientsVideosPage({
  searchParams,
}: {
  searchParams?: { pin?: string };
}) {
  const videos = [
    "EVC08tLCUww",
    "_sQmnqiiKJM",
    "x4kisee9GY0", 
    "2OyADKkNIOo",
  ];

  const pinned = searchParams?.pin;
  const orderedVideos = pinned && videos.includes(pinned)
    ? [pinned, ...videos.filter((v) => v !== pinned)]
    : videos;

  return (
    <div className="container max-w-6xl py-12">
      {/* Wavy background behind content */}
      {/** @ts-expect-error Server Component using Client Component is allowed */}
      <WavyBackground
        containerClassName="fixed inset-0 -z-10 pointer-events-none"
        blur={12}
        speed="fast"
        waveOpacity={0.4}
      />
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Clients Videos</h1>
        <p className="text-muted-foreground mt-2">
          Watch real stories from our happy clients.
        </p>
      </header>

      <section aria-labelledby="testimonials-heading" className="space-y-6">
        <h2 id="testimonials-heading" className="text-2xl font-semibold">
          Our Clients&apos; Testimonials
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {orderedVideos.map((id) => (
            <div key={id} className="rounded-lg border border-border bg-card p-3">
              <div className="relative w-full aspect-[9/16] overflow-hidden rounded-md">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${id}`}
                  title="Client testimonial video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}