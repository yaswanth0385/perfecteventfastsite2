import Navigation from "@/components/Navigation";
import Image from "next/image";
import { Instagram } from "lucide-react";
import GalleryGrid from "@/components/GalleryGrid";

export default function Page() {
  const allImages = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592957922-ojekxqd9iao.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592959667-3b2nmu3uipy.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592961293-mkvw2u84a1e.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592962892-c4u5v93tzfk.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592964304-6jpwafaugf7.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592966257-cpnkcaqwh8p.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592967731-e3kt93n2x55.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592969247-7swy18x161b.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592971333-iwjh1c1esln.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592972881-n85i0ujz37.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592974430-jkpf7vjvsf8.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592975748-aswonuohhgw.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592977577-w6qhexk2awn.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592979700-vt6mowg1xn.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592981268-iig5ccf0sto.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757592982564-9v9j819cyn9.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593269150-n8jtolca5ln.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593270638-36c8lratk2o.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593272077-x83ii2189i.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593273623-1ab4e8vxf41h.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593274942-ktyu9169pd.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593276177-qodeugh3a2n.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593277730-agsyjffhii4.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593279078-vz6gykbcxqs.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593280402-m3qopsdjvt.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593281891-wwp39vvuz8g.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593283325-e5nhn0vept4.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757593285153-3nzl9ja9pfq.png",
  // last 13 for Our work
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594339941-g35650h6u1h.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594343000-1n4g69rqusp.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594345558-w8v9l2mi6ni.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594349168-3bmzjrkiiuo.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594351941-3m90abm9ekc.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594354353-4kmbs6yvb6w.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594357176-3shzgm0k0wq.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594359925-6kz322kvbc.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594362714-lzyp9geu6h8.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594370386-phloynn90po.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594373232-fu1ar8mes6b.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594375950-6vslkvqfhhs.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757594378676-if5g3tr8ri.png"];

  const workImages = allImages.slice(-13);
  const smileImages = allImages.slice(0, -13);

  // New: Awards (uploaded) - intrinsic size (no cropping)
  const awardsImages = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963060610-gf314muudbo.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963062898-vfyhqrq74f.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963064777-1yhmr4q097w.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963066749-hdp9027f3gr.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963069407-ahrye5q9pqe.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963070967-dkhhe21suw.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963073060-wnac1uazzx.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963074909-ddxh9xmdzll.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757963076904-eqqpq5dwo0d.jpg",
  ];

  // New: Our happy clients (uploaded) - rendered at intrinsic size (no cropping)
  const happyClientImages = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942969666-xbppjdysixg.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942971278-ghgmf0amir6.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942973941-uzghndien9q.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942976225-ct5ppewd91.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942978537-v0hieum3z68.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942980326-hum8ftlui79.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942984243-eyyqjj16kbp.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942988473-o59fnqcw9n9.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942990618-ibqn3rved4.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942992010-cc8bxeqj1xk.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942993853-5in2h9w5dnm.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942995652-coje8vshjwk.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942997539-p3vewgb6xk.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757942999413-5a04kd4hz89.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943000946-eb4hkqbg6qg.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943003395-axmzfgqfso9.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943014633-ew5x0elqdk5.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943017915-yv57ab8ynv.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943020133-im0scx1apj.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943022127-jqskdz0o51f.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943024144-tikf8vxzxt.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943026132-1wvhuwbg8s1h.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943029020-a2o9bhzvqpd.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943033669-1avdzjkwt7.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943036170-p9m92d8p5co.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757943039211-coorc1gn8pm.jpg"
  ];

  return (
    <>
      <Navigation />
      <main className="pt-20">
        <div className="container max-w-6xl">
          <h1 className="text-3xl font-bold font-heading">Our Work</h1>
          <p className="text-muted-foreground mt-2">
            Discover our portfolio of successful events and see how we bring visions to life
          </p>
          <div className="mt-4">
            <a
              href="https://www.instagram.com/perfecteventmanagement14/profilecard/?igsh=OGhyeXc5dHdjMm90"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Instagram className="size-4" aria-hidden />
              See more of our work here
            </a>
          </div>
        </div>

        {/* Awards - above Our happy clients */}
        <section className="mt-10">
          <div className="container max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-heading font-bold">Awards</h2>
            <p className="text-muted-foreground mt-2">Recognition and milestones we're proud of.</p>
            <GalleryGrid images={awardsImages} className="mt-6" />
          </div>
        </section>

        {/* Our happy clients - above recent works */}
        <section className="mt-10">
          <div className="container max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-heading font-bold">Our happy clients</h2>
            <p className="text-muted-foreground mt-2">Uncropped memories from our wonderful clients.</p>
            <GalleryGrid images={happyClientImages} className="mt-6" />
          </div>
        </section>

        {/* Our work */}
        <section className="mt-10">
          <div className="container max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-heading font-bold !whitespace-pre-line !whitespace-pre-line">Our recent works</h2>
            <p className="text-muted-foreground mt-2">Highlights from recent projects.</p>

            <GalleryGrid images={workImages} className="mt-6" imgClassName="aspect-square w-full object-cover" />
          </div>
        </section>

        {/* See our clients smiles */}
        <section className="mt-10">
          <div className="container max-w-6xl">
            <h2 className="text-2xl md:text-3xl font-heading font-bold">See our clients smiles</h2>
            <p className="text-muted-foreground mt-2">A few happy moments we captured with our clients.</p>

            <GalleryGrid images={smileImages} className="mt-6" imgClassName="aspect-square w-full object-cover" />
          </div>
        </section>
      </main>
    </>);

}