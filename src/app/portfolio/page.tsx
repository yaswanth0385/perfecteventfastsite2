import Navigation from "@/components/Navigation";
import PortfolioPage from "@/components/PortfolioPage";

export default function Page() {
  return (
    <div className="min-h-dvh w-full bg-background text-foreground">
      <Navigation />
      <main className="pt-16">
        <div className="container max-w-6xl">
          <PortfolioPage />
        </div>
      </main>
    </div>
  );
}