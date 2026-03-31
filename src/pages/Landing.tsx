import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, TrendingUp, Instagram, Lightbulb, Zap, BookMarked, ArrowRight, Star } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const niches = ["Fitness", "Tech", "Travel", "Food", "Beauty", "Business", "Fashion", "Gaming"];

const features = [
  {
    icon: Instagram,
    title: "Profile Analysis",
    description: "AI analyzes your Instagram handle to understand your content style, audience, and tone of voice.",
  },
  {
    icon: TrendingUp,
    title: "Trend Research",
    description: "Stay ahead with real-time trend intelligence for your specific niche on Instagram.",
  },
  {
    icon: Lightbulb,
    title: "AI Idea Generation",
    description: "Get 6 fresh, tailored content ideas combining your profile insights and current trends.",
  },
  {
    icon: BookMarked,
    title: "Saved Ideas Library",
    description: "Bookmark your favorite ideas and revisit them anytime from your personal library.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "From niche to ready-to-use content ideas in under 30 seconds.",
  },
  {
    icon: Sparkles,
    title: "Niche-Specific",
    description: "Ideas crafted specifically for your niche — not generic suggestions that don't fit your brand.",
  },
];

const testimonials = [
  { name: "Sarah K.", niche: "Fitness", quote: "I went from posting randomly to having a full content calendar. influ.ai changed my game." },
  { name: "Marcus T.", niche: "Tech", quote: "The trend research alone is worth it. I'm always posting about what's relevant before my competitors." },
  { name: "Priya M.", niche: "Food", quote: "Finally an AI tool that actually understands Instagram content. The ideas are specific and actionable." },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">influ.ai</span>
          </div>
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button size="sm">Go to Dashboard <ArrowRight className="ml-1 w-4 h-4" /></Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">Log in</Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Get Started Free</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-3xl" />
        </div>
        <div className="container text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6 text-sm px-4 py-1.5">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            AI-Powered for Instagram Creators
          </Badge>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            Never Run Out of{" "}
            <span className="text-primary">Instagram Ideas</span>{" "}
            Again
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            influ.ai analyzes your Instagram profile, researches what's trending in your niche, and generates personalized content ideas — all in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="text-base px-8 h-12 shadow-lg shadow-primary/30">
                Start Generating Ideas Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-base px-8 h-12">
                Log In
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">No credit card required · Free to start</p>
        </div>

        {/* Niche pills */}
        <div className="container mt-16">
          <p className="text-center text-sm text-muted-foreground mb-4">Works for every niche</p>
          <div className="flex flex-wrap justify-center gap-2">
            {niches.map((niche) => (
              <Badge key={niche} variant="outline" className="px-4 py-1.5 text-sm font-medium">
                {niche}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/40">
        <div className="container">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything you need to grow on Instagram
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              A complete AI toolkit built specifically for content creators who want to stay relevant and consistent.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-md hover:border-primary/30 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container max-w-3xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">How it works</h2>
            <p className="text-lg text-muted-foreground">Three simple steps to endless content ideas.</p>
          </div>
          <div className="space-y-6">
            {[
              { step: "01", title: "Select your niche & Instagram handle", desc: "Tell us what you create content about and link your Instagram profile." },
              { step: "02", title: "AI analyzes your profile & trends", desc: "Our AI studies your content style and researches what's trending in your niche right now." },
              { step: "03", title: "Get personalized content ideas", desc: "Receive 6 tailored ideas with titles, descriptions, content types, and hashtags — ready to use." },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start p-6 bg-card border border-border rounded-2xl">
                <div className="text-3xl font-black text-primary/20 leading-none w-12 shrink-0">{item.step}</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/40">
        <div className="container">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Loved by creators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-card border border-border rounded-2xl p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-sm text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.niche} Creator</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ready to level up your content?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of creators using influ.ai to stay consistent, relevant, and creative.
          </p>
          <Link href="/register">
            <Button size="lg" className="text-base px-10 h-12 shadow-lg shadow-primary/30">
              Get Started for Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sm text-foreground">influ.ai</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 influ.ai. Built for Instagram creators.</p>
        </div>
      </footer>
    </div>
  );
}
