import Navigation from "@/components/Navigation";
import AboutPage from "@/components/AboutPage";

export default function Page() {
  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <Navigation />
      <main className="pt-16">
        <section>
          <div className="container max-w-6xl">
            <AboutPage />
          </div>
        </section>
      </main>
    </div>
  );
}