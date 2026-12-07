import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="px-4 md:px-8">
        <div className="container-narrow flex h-16 items-center md:h-20">
          <Link to="/" className="text-xl font-bold tracking-tight text-foreground md:text-2xl">
            Aye-Dev
          </Link>
        </div>
      </header>

      <main className="hero-section relative flex flex-1 items-center justify-center overflow-hidden px-4 py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative z-10 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-primary">Error 404</p>
          <h1 className="mb-4 text-4xl font-bold text-primary-foreground md:text-display-sm">
            This page doesn't exist
          </h1>
          <p className="mx-auto mb-10 max-w-md text-lg text-primary-foreground/70">
            The link may be broken or the page may have moved. Let's get you back on track.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild variant="heroDark" size="xl" className="w-full sm:w-auto">
              <Link to="/">
                <ArrowLeft className="h-4 w-4" />
                Back to home
              </Link>
            </Button>
            <Button asChild variant="heroDarkOutline" size="xl" className="w-full sm:w-auto">
              <a href="/#contact">Get a free redesign preview</a>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
