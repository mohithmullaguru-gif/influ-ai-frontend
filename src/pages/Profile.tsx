import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, ArrowLeft, Instagram, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { profileApi } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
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

export default function Profile() {
  const [, navigate] = useLocation();
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [selectedNiche, setSelectedNiche] = useState("");
  const [handle, setHandle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    profileApi.getProfile()
      .then((res) => {
        setProfile(res.data);
        setSelectedNiche(res.data.niche);
        setHandle(res.data.instagram_handle || "");
      })
      .catch(() => navigate("/onboarding"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await profileApi.updateProfile({
        niche: selectedNiche,
        instagram_handle: handle.replace("@", "").trim(),
      });
      toast.success("Profile updated successfully!");
    } catch (err: any) {
      toast.error(err.response?.data?.detail || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Profile Settings</h1>
            <p className="text-sm text-muted-foreground">Manage your niche and Instagram handle</p>
          </div>
        </div>

        {/* Account Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Name</span>
              <span className="text-sm font-medium text-foreground">{user?.name}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-muted-foreground">Email</span>
              <span className="text-sm font-medium text-foreground">{user?.email}</span>
            </div>
          </CardContent>
        </Card>

        {/* Niche */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Your Content Niche</CardTitle>
            <CardDescription>Change your niche to get different content ideas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {NICHES.map((niche) => (
                <button
                  key={niche.id}
                  onClick={() => setSelectedNiche(niche.id)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all cursor-pointer",
                    selectedNiche === niche.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/40 hover:bg-accent"
                  )}
                >
                  <span className="text-xl">{niche.emoji}</span>
                  <span className={cn("text-xs font-semibold", selectedNiche === niche.id ? "text-primary" : "text-foreground")}>
                    {niche.label}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Instagram Handle */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-base">Instagram Handle</CardTitle>
            <CardDescription>Used for AI profile analysis and idea personalization</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="yourhandle (without @)"
                className="pl-10 h-11"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Button
          className="w-full h-11 text-base"
          onClick={handleSave}
          disabled={saving || !selectedNiche || !handle.trim()}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <CheckCircle2 className="w-4 h-4 mr-2" />}
          Save Changes
        </Button>
      </div>
    </div>
  );
}
