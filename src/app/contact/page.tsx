import Navigation from "@/components/Navigation";
import { SendMessageForm } from "./SendMessageForm";

export default function Page() {
  return (
    <div className="min-h-dvh">
      <Navigation />
      <main className="pt-16">
        <div className="container max-w-4xl">
          <section className="space-y-6">
            <header className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-primary">
                Contact Perfect Event Management
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                We would love to stay connected and keep you inspired with our work. Feel free to reach out anytime for bookings or collaborations!
              </p>
              <p className="text-sm md:text-base">Warm Regards, Team Perfect Event Management</p>
            </header>

            {/* Send Message Section */}
            <section>
              <SendMessageForm />
            </section>

            <div className="grid gap-4">
              <a
                href="https://wa.me/c/917842839103"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-3xl bg-card px-4 py-3 ring-1 ring-border hover:bg-card/80"
              >
                <span className="font-semibold">📞 WhatsApp Business</span>
              </a>

              <a
                href="https://www.instagram.com/perfecteventmanagement14/profilecard/?igsh=OGhyeXc5dHdjMm90"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-3xl bg-card px-4 py-3 ring-1 ring-border hover:bg-card/80"
              >
                <span className="font-semibold">📷 Instagram</span>
              </a>

              <a
                href="https://www.facebook.com/anand.nandu.378?mibextid=ZbWKwL"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-3xl bg-card px-4 py-3 ring-1 ring-border hover:bg-card/80"
              >
                <span className="font-semibold">📘 Facebook</span>
              </a>

              <a
                href="https://www.youtube.com/@perfecteventmanagement5144"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-3xl bg-card px-4 py-3 ring-1 ring-border hover:bg-card/80"
              >
                <span className="font-semibold">▶ YouTube</span>
              </a>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <a
                href="https://share.google/x0lBnzlfnsXQNV2xQ"
                target="_blank"
                rel="noreferrer"
                className="rounded-3xl bg-card p-4 ring-1 ring-border hover:bg-card/80"
              >
                <div className="text-sm text-muted-foreground">Google Business Profile</div>
                <div className="mt-1 font-semibold">PERFECT EVENT MANAGEMENT</div>
                <div className="text-sm">5.0 (58 reviews) • Google reviews</div>
              </a>

              <a
                href="tel:+919553176333"
                className="rounded-3xl bg-card p-4 ring-1 ring-border hover:bg-card/80"
              >
                <div className="text-sm text-muted-foreground">Phone</div>
                <div className="mt-1 font-semibold">+91 95531 76333</div>
                <div className="mt-2 text-xs text-muted-foreground">Tap to call</div>
              </a>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-3xl ring-1 ring-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d60926.35243783652!2d78.50207043770752!3d17.36868727969933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3bcb99d2f765217d%3A0x877393b07100674f!2sRoad%20No%20%3A%201%2C%20PERFECT%20EVENT%20MANAGEMENT%2C%20Govt%20B.C%20Hostel%2C%20Laxmi%20Nagar%20Colony%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana!3m2!1d17.3686915!2d78.5432703!4m5!1s0x3bcb99d2f765217d%3A0x877393b07100674f!2sRoad%20No%20%3A%201%2C%2011-9-95%2F2%2C%20beside%20Govt%20B.C%20Hostel%2C%20Laxmi%20Nagar%20Colony%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana%20500102!3m2!1d17.3686915!2d78.5432703!5e0!3m2!1sen!2sin!4v1757670270992!5m2!1sen!2sin!3m3!1m2!1s0x3bcb99d2f765217d!2sRoad%20No%20%3A%201%2C%20PERFECT%20EVENT%20MANAGEMENT%2C%20Govt%20B.C%20Hostel%2C%20Laxmi%20Nagar%20Colony%2C%20Kothapet%2C%20Hyderabad%2C%20Telangana!2m2!1d17.3686915!2d78.5432703!5e0!3m2!1sen!2sin!4v1757670270992!5m2!1sen!2sin"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}