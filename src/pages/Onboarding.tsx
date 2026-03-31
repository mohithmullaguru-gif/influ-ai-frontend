import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, CheckCircle2, Instagram, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { profileApi } from "@/lib/api";
import { cn } from "@/lib/utils";

const NICHES = [
  { id: "fitness", label: "Fitness", emoji: "💪" },
  { id: "tech", label: "Tech", emoji: "💻" },
  { id: "travel", label: "Travel", emoji: "✈️" },
  { id: "food", label: "Food", emoji: "🍕" },
  { id: "beauty", label: "Beauty", emoji: "💄" },
  { id: "business", label: "Business", emoji: "📈" },
  { id: "fashion", label: "Fashion", emoji: "👗" },
  { id: "lifestyle", label: "Lifestyle", emoji: "🌿" },
  { id: "gaming", label: "Gaming", emoji: "🎮" },
  { id: "education", label: "Education", emoji: "📚" },
];

export default function Onboarding() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedNiche, setSelectedNiche] = useState("");
  const [handle, setHandle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFinish = async () => {
    if (!handle.trim()) {
      toast.error("Please enter your Instagram handle.");
      return;
    }
    setLoading(true);
    try {
      await profileApi.onboard({
        niche: selectedNiche,
        instagram_handle: handle.replace("@", "").trim(),
      });
      toast.success("Profile set up! Let's generate your first ideas.");
      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.response?.data?.detail || "Failed to save profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-foreground">influ.ai</span>
          </div>
          {/* Progress */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className={cn("flex items-center gap-2 text-sm font-medium", step >= 1 ? "text-primary" : "text-muted-foreground")}>
              <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold", step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                {step > 1 ? <CheckCircle2 className="w-4 h-4" /> : "1"}
              </div>
              Choose Niche
            </div>
            <div className="w-12 h-px bg-border" />
            <div className={cn("flex items-center gap-2 text-sm font-medium", step >= 2 ? "text-primary" : "text-muted-foreground")}>
              <div className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold", step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
                2
              </div>
              Instagram Handle
            </div>
          </div>
        </div>

        {/* Step 1: Niche Selection */}
        {step === 1 && (
          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-2">What's your content niche?</h2>
            <p className="text-muted-foreground mb-8">
              We'll use this to research trends and generate ideas tailored specifically to your audience.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-8">
              {NICHES.map((niche) => (
                <button
                  key={niche.id}
                  onClick={() => setSelectedNiche(niche.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-150 cursor-pointer",
                    selectedNiche === niche.id
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border bg-background hover:border-primary/40 hover:bg-accent"
                  )}
                >
                  <span className="text-2xl">{niche.emoji}</span>
                  <span className={cn("text-xs font-semibold", selectedNiche === niche.id ? "text-primary" : "text-foreground")}>
                    {niche.label}
                  </span>
                </button>
              ))}
            </div>
            <Button
              className="w-full h-11 text-base"
              disabled={!selectedNiche}
              onClick={() => setStep(2)}
            >
              Continue <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Step 2: Instagram Handle */}
        {step === 2 && (
          <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Instagram handle</h2>
            <p className="text-muted-foreground mb-8">
              Our AI will analyze your profile to understand your content style and generate ideas that match your brand.
            </p>
            <div className="space-y-4 mb-8">
              <Label htmlFor="handle" className="text-base font-medium">Instagram Username</Label>
              <div className="relative">
                <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="handle"
                  type="text"
                  placeholder="yourhandle (without @)"
                  className="pl-10 h-12 text-base"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Example: if your Instagram is @fitnessguru, enter <strong>fitnessguru</strong>
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-11" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                className="flex-1 h-11 text-base"
                disabled={!handle.trim() || loading}
                onClick={handleFinish}
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
                Start Generating Ideas
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
