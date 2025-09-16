import Navigation from "@/components/Navigation";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-dvh">
      <Navigation />
      <main className="pt-16">
        <div className="container max-w-6xl py-12">
          <h1 className="text-3xl font-bold">Our Team</h1>
          <section className="mt-8">
            <h2 className="text-2xl font-semibold">Event Managers</h2>
            <p className="mt-2 text-muted-foreground">Meet the dedicated managers who bring every detail together.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584223145-lflwlvmhnaf.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584230867-oo5m0isedyr.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584232159-ncawtdhhfig.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584233713-r42kqnfld4.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584240240-brb6zbllvyl.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584241667-x2npax0689.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584243120-iqokjae088a.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584258121-f4ycd3ff7un.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584259759-qku090hhylf.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584261263-yh54i82x0ih.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584263225-08hf4659a2lt.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584265459-uskbqlgt9q.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584267568-lwj3ct2kbr.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584269083-vyvwf58au5.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-full ring-1 ring-border">
                  <Image
                    src={src}
                    alt={`Event manager ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Event Co-Ordinator's (Male Promotors) */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Event Co-Ordinator&apos;s (Male Promotors)</h2>
            <p className="mt-2 text-muted-foreground">Our on-ground male promotors who engage with excellence.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584980530-lnywu6f90ll.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584982288-57d6jn4mhap.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584986066-c2ircotyhbj.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584987914-oabuniymlxa.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584989394-kmu4y3bz8o7.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584992464-wwlbllaerci.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584993813-rs66h1x2vlo.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584995060-imlatuqxr6e.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584996742-f33krvub40b.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584998342-i9ky797cbxf.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-full ring-1 ring-border">
                  <Image
                    src={src}
                    alt={`Male promotor ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Event Co-Ordinator's (Female Promotors) */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Event Co-Ordinator&apos;s (Female Promotors)</h2>
            <p className="mt-2 text-muted-foreground">Our on-ground female promotors who engage with excellence.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584695429-xie3rm7o3gg.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584697013-wxylous7x0e.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584698552-g99zkaf6vaf.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584700301-ps60rrkhw1e.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584701914-b6qo3vjame4.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584703443-9emgr0ld7ce.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584704894-qae62ae7exn.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584706851-hjs83cf5f8.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584708403-j9t9f5au65.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757584709984-jp81cz698pj.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-full ring-1 ring-border">
                  <Image
                    src={src}
                    alt={`Female promotor ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Female Hosts */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Female Hosts</h2>
            <p className="mt-2 text-muted-foreground">Professional female hosts who elevate every event.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585407680-winvjo56.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585410270-371pu3pq8uk.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585412417-d7fpcnescgk.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585414069-luee98whh2.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585416048-07wv3gynip93.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                  <Image
                    src={src}
                    alt={`Female host ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Anchors */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Anchors</h2>
            <p className="mt-2 text-muted-foreground">Our professional anchors and emcees.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585680734-snkjewsjc1.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585682762-dq7cwhd9dz5.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585685011-c68l9oiek08.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585687056-mt5coi8svr.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585689710-57y8s6hyoau.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585692072-i6piwc052r.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585694170-rhn9moc1twq.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585696532-7atvcm0m1v.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585700562-bbnuja9eo7j.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585703508-5t4dd2bp5l8.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585705794-6rl5tfrrk8i.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                  <Image
                    src={src}
                    alt={`Anchor ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Bouncers */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Bouncers</h2>
            <p className="mt-2 text-muted-foreground">Our professional bouncers and security team.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585867398-0s4xn45wtwej.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585871299-qd0ux9jxvsd.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585873724-7mfb9732w5b.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585875888-ni01spc285.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585878248-u8kyz0mvrwd.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                  <Image
                    src={src}
                    alt={`Bouncer ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Female Bouncers */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Female Bouncers</h2>
            <p className="mt-2 text-muted-foreground">Our professional female bouncers and security team.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585987971-b1mg7ltva4.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585990553-32uz7kuk1m4.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585992830-yusziolpcm.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585994991-x4jyv3xvug.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757585997104-bd9e0orktdg.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                  <Image
                    src={src}
                    alt={`Female bouncer ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Catering Boys */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Catering Boys</h2>
            <p className="mt-2 text-muted-foreground">Our disciplined catering boys ensuring seamless service.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586175984-9xd63ue0up.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586178333-13qsuxsubtl.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586180043-5vzwohy43no.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586182654-v8xsoa1ys7.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586184753-9rlgzhr122o.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586187078-1mjfrln1818.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                  <Image
                    src={src}
                    alt={`Catering boy ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* New Section: Catering Girls */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Catering Girls</h2>
            <p className="mt-2 text-muted-foreground">Our disciplined catering girls ensuring seamless service.</p>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {[
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586325576-r8no42qj5or.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586328079-wbvq6flzz2g.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586330379-vtdp57ofj6f.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586332339-99v2jfc8m6.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586334173-rwsqhlukeeq.png",
                "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757586335883-y4g4kiv3kq.png",
              ].map((src, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-md ring-1 ring-border bg-muted">
                  <Image
                    src={src}
                    alt={`Catering girl ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}