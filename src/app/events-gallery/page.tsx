import Navigation from "@/components/Navigation"
import { GalleryGrid } from "@/components/GalleryGrid"

export default function EventsGalleryPage(): JSX.Element {
  const celebrityImages: string[] = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962668711-oobuytjcec.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962671102-yfqodtlfcd8.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962672709-zibwsiw2b4.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962674247-agajnyvnugf.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962675777-yhekwqkmduh.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962678056-kekprhvl1pa.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962680811-nwuqzfz0tf.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962682773-abylufqsqp.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962445454-i4krid4pwu.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962447035-1kgv5927vui.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962448335-6c67sl1dhve.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962450491-8io0fo7d45g.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962452114-1whn1p27p66.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962453659-ed80kaunyck.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962455148-7zzx47buqim.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962456582-8fyjy43npfk.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962458312-m702bmvw2ob.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962460077-nbdfbaqnqim.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962461917-dd5ar41hce.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962463759-wy6sevbi55r.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962465638-uedmatflmr.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962467248-xb71mthlepg.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962469033-eam4rz64fpu.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962470722-53nco63aroa.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962472283-oxx4226quf.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962473897-g2sq4d1t2t6.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962475650-7qdia3ii0sq.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962477477-aoiv6ohonvm.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962254359-xxwnkqv3oim.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962255665-bf07ahbofid.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962258738-5b89adgukr2.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962260329-l2uxkgzaxvj.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962262165-6t7y8sqtf9c.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962264049-sioeelz92ue.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962265959-adm3qylj1ru.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962267648-z3pmvhou61.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962270491-d5m79usg16s.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962272110-4g3gyrss46g.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962274130-1m1e7ysuvxl.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962275961-7sprc545gkm.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962277898-mqk94wq503i.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962279532-gy2n8yaqx8i.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962281159-ackq1y8i28.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962283770-132d0l53hwv.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962285156-t5saicgkuj.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962286692-bvo6hm8putd.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962287976-ppj9os9czch.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757962289872-cwomiszyj6o.jpg",
  ]

  const images: string[] = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961854684-8zvycrnwjta.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961856722-innzni9498.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961858986-jgxa0w12ue.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961861423-85wsmsvt24u.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961863925-89f9ydqlt6g.jpg",

    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961036433-yypudxm9bhg.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961038095-ox3cvfqwpbf.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961040242-19gd1o6cjali.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961042045-sl20hz9q028.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961044286-xjzbn8zmz5l.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961046696-jtlzdwe2ozq.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961048527-4zemzmpn5vo.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961050823-ti8e1h7g0dh.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961053399-zpmzw8pjit9.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961056215-obdt9o142i.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961057758-svixwax9th.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961059395-46dlptoqkms.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961061616-fetw158bib.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961063100-p17en53te4.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961065003-ahtiiqcmj9t.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961067029-ipjl2l4ts4a.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961069132-8dbpuw718cx.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961070834-5pmp1lk1jjq.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961073095-1fu8hj18ee1.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757961074898-pn9zc5zr1bk.jpg",

    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960833734-darkj1pwa06.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960834994-gapnqaubyxl.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960836586-akmfcqzjdee.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960838043-9q6p81uk7as.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960839286-h9gfkx2rkc.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960841154-ac7gkstc2bv.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960843157-dfd8qgvdf6a.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960845233-ummdzpez6r.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960847070-tjcdxr8pjts.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960849028-pdxdtu0xsz.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960850992-jg1fh4mpm7a.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960852755-yhijpnxgl7h.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960854653-ln9z2rusb5j.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960856659-p2wr6iwl1vh.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960858601-hs76ptchihq.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960860353-w3d5wgdftc.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960862130-pvoa06bw4z.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960864416-00wx7aa5rkd2l.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960866475-u5qg5f8yvw.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757960868076-8u995pkoyfs.jpg",

    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959859508-fmtys6ji2gq.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959861513-mojnutuz07p.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959864970-yyd2aev5tj.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959867117-igwxbh31g6.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959869045-veluy20jrcd.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959871198-o3csn4z88om.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959872700-5vx8n68a6fd.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959874290-btwcp35b9g6.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959875309-d99fclfeewq.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959876581-jivrz9p90db.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959878667-2o94edt0j9h.jpg",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/1757959880292-i1npy3z8yl.jpg"
  ]

  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <Navigation />
      <main className="pt-16">
        <section className="container max-w-6xl py-10">
          <h1 className="text-3xl font-semibold mb-6">Events Gallery</h1>
          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-medium">Celebrities Event Management</h2>
            <GalleryGrid images={celebrityImages} />
          </div>
          <div className="space-y-4">
            <h2 className="text-xl font-medium">Our Gallery</h2>
            <GalleryGrid images={images} />
          </div>
        </section>
      </main>
    </div>
  )
}