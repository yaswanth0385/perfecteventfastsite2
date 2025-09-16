import Navigation from "@/components/Navigation";
import Image from "next/image";

export default function Page() {
  return (
    <>
      <Navigation />
      <div className="container max-w-6xl mx-auto px-4 pt-16 py-12">
        <h1 className="text-3xl font-bold font-heading">Our Specials</h1>
        <p className="text-muted-foreground mt-4">
          Exclusive offers and packages. Content coming soon.
        </p>

        {/* Special Vehicle Entry */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Special Vehicle Entry</h2>
          <p className="mt-2 text-muted-foreground">Grand bridal/groom entries with themed thrones, floats and decorated vehicles.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592207433-m2o88b7dmh.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592209476-sfpyidhkdfe.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592212195-97jpg0ccoz9.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592214787-vrcuktdd1y.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592217223-aisde90b08q.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592219738-xht4d771h0s.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592221980-7c3hpibeoo.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Special Vehicle Entry ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Balloon Entry */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Balloon Entry</h2>
          <p className="mt-2 text-muted-foreground">Magical balloon releases and walk-ins for a dreamy entrance.</p>
          {/* Provide balloon image URL(s) to display here */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592541035-33njdynaloa.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Balloon Entry ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Singers and Instruments */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Singers and Instruments</h2>
          <p className="mt-2 text-muted-foreground">Vocalists and instrumentalists for live performances.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592081307-u3v5kez1w8.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592083073-ocec3v3ltf.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592084970-tyezscx5zw.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592087236-el5dcdtyf46.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592088959-3cqcs9x7d2x.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592090907-3tlr8phzrvm.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592093179-ha8sqdkfav4.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592096024-wioglst2k7d.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Singers and Instruments ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* DJ Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">DJ</h2>
          <p className="mt-2 text-muted-foreground">Our featured DJs for special events.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586533810-1cujkhg0yb6.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586535156-z70uyxxvq7l.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586536988-tcexec9ypde.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586538620-h8v5dmkdv9s.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586540610-eazn1ryypzq.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586542343-s50g2afyy2.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586544683-nafbhf983me.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`DJ ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Make Up Artists Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Make Up Artists</h2>
          <p className="mt-2 text-muted-foreground">Our featured makeup artists for special events.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586868570-6h7tahxp2zr.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586871305-366jwwbacov.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586873795-qziozb3hgwe.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586875824-svw7oxdle9m.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Make Up Artist ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Mehendi Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Mehendi</h2>
          <p className="mt-2 text-muted-foreground">Intricate mehendi designs for weddings and special occasions.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587042571-559k2dh4od4.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587045030-j7pg2igw9q.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587047592-xk6d89wdfri.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587049583-pjyyilal6y.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Mehendi ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Dance & Choreographer Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Dance & Choreographer</h2>
          <p className="mt-2 text-muted-foreground">Professional choreography and dance training for events.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587861868-y64wehelbxh.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587863766-kvjwq7v0n7.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587866500-5ddqqfhfp6i.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587880040-ktkg1b2pqbj.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587881367-gryrwgivefb.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587882289-h9nd5e9dvwq.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588165488-evh4l8tneto.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588166775-lojz589ow.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588168086-gzri4qjthp6.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588169629-0oi5qfkazkb.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588171116-z2jiwplb0x.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588172316-bpvh9gebdp7.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588173581-axplmt5ktvp.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588174746-ir83f5wtsw.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588176111-m0o83shb8a.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588177412-rmb7jbq9pm.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588178827-ffc4hxeq50o.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588179766-ca29qnx3z5o.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588181022-v4x9wcqlncd.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588182408-mm9i78ktpf.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588183821-36ksr61npxi.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588185261-r86fosie6qt.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757588186196-vunwzy9nr0q.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Dance and Choreographer ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Traditional Dance Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Traditional Dance</h2>
          <p className="mt-2 text-muted-foreground">Classical dance performances.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587432891-3sb5ob0yqtq.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587435134-kzwofdz16yq.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587438185-46hia0urxwg.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Traditional Dance ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Special Welcome Dancers Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Special Welcome Dancers</h2>
          <p className="mt-2 text-muted-foreground">Elegant welcome performances for your guests.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587709990-29o1bp41emi.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587711900-qa2bik9bnwb.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587713578-iee7qe3qymr.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587715222-35we3k5dh2i.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587717381-xiygxmggmws.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587719314-bc198tqgg9.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587721285-oim0638uir.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587722958-ltby1oqi55d.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Special Welcome Dancers ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Russian Girls - Traditional Wear */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Russian Girls – Traditional Wear</h2>
          <p className="mt-2 text-muted-foreground">Showcasing traditional attire.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587216539-2hgq9b31mk2.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587218636-uze35lj36s.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587220864-k2jikv1ebs.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587222931-p8n2rp3c5wq.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Traditional Wear ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Russian Girls - Party Wear */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Russian Girls – Party Wear</h2>
          <p className="mt-2 text-muted-foreground">Vibrant party looks for events.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587276501-5tfhqgru814.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587279055-8foc7x2uvz2.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587281453-bkphsws2i7p.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757587283674-t85l5b84fpf.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Party Wear ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Punjabi Dhol */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Punjabi Dhol</h2>
          <p className="mt-2 text-muted-foreground">Energetic dhol performers for baraat and celebrations.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757589911537-fy1l9rrloxd.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757589914019-4125nmpvy2q.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757589916639-asbjhljc06.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757589918675-drfo6jve205.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757589920968-lfc19vw5l7.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Punjabi Dhol ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Kerala Band */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Kerala Band</h2>
          <p className="mt-2 text-muted-foreground">Traditional Kerala percussion ensemble for grand processions.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590038331-npo3coioap.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590040480-dackg2f6ce.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590042493-sohg4z63sfk.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590044423-kbysetfcav.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590046274-vzyputpw4s.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Kerala Band ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Sannai Melam */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Sannai Melam</h2>
          <p className="mt-2 text-muted-foreground">Traditional Tamil nadaswaram and tavil ensemble.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590133425-fe40swrv1cc.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590135940-xudvasv8jcp.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590138192-widle6339om.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590140859-02555ghi5czb.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590143088-2l83tfezu7u.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Sannai Melam ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Live Band */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Live Band</h2>
          <p className="mt-2 text-muted-foreground">High‑energy live music performances for any occasion.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590287548-gqy6ehtjvt6.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590289657-cenerz85wyo.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590290893-afgxwmen8m.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590291848-z3rrbetnl9.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590292839-s8omqsem23.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590294413-ejw4tewqrn.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590296623-bozoz92ujs.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Live Band ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Professional Bartender */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Professional Bartender</h2>
          <p className="mt-2 text-muted-foreground">Craft cocktails and flair bartending for premium events.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590565200-aa6usst0das.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590567800-8d6q0ht5xyf.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590569945-gk6ml1isqr.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590572034-e0xdgmz5syr.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590574528-kg2g9h09gg.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590576931-ethkx081h7f.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Professional Bartender ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Artists & Magicians */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Artists & Magicians</h2>
          <p className="mt-2 text-muted-foreground">Face painting, nail art, ventriloquism, magic shows, and more.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590721087-qej8ezoca2o.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590723523-zabl48shp6b.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590725882-swlnrvpgisn.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590728224-8ucnlvgdwx.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590732854-ypo2zwoxwdg.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590734916-95mkh73mq2h.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590737214-ry9tenrmmzm.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590744271-5f36j2cg4ic.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590747355-iv1gftkxsd.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Artist or Magician ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Running DJ and Dancefloor */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Running DJ and Dancefloor</h2>
          <p className="mt-2 text-muted-foreground">Mobile DJ setups and LED dancefloors.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590893989-7gqhyr1xgbb.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590896756-lp0hkrh6x3.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590899488-5pxnabu3ve.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757590903774-n7eb24hbjb.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Running DJ and Dancefloor ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Special Attractions */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Special Attractions</h2>
          <p className="mt-2 text-muted-foreground">Unique experiences like magazine frames, 360 booths, caricatures, robots, photobooths, and VR.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591688119-3h1zj4fzv9u.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591690079-6ojialrysbc.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591692103-128hyqixlw1j.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591693882-f469mgjswkj.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591695865-r86s990jgf.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591698104-ud6oc3uqjm9.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591700341-n1jhc4u1gjr.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Special Attraction ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Valet Parking */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">Valet Parking</h2>
          <p className="mt-2 text-muted-foreground">Professional valet services for seamless guest arrivals.</p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591925477-zczp2qmr4b.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591927424-fodmmhv9bmr.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591929697-qr6pwwhbbgr.png",
              "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757591931893-od592ufm3k.png",
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                <Image
                  src={src}
                  alt={`Valet Parking ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}