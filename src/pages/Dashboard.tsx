import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles, Loader2, BookMarked, Trash2, RefreshCw,
  Instagram, TrendingUp, Lightbulb, LogOut, User, Hash
} from "lucide-react";
import { toast } from "sonner";
import { aiApi, ideasApi, profileApi } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

interface Idea {
  id: number;
  title: string;
  description: string;
  content_type: string;
  niche: string;
  hashtags: string;
  is_saved: boolean;
  created_at: string;
}

interface Profile {
  niche: string;
  instagram_handle: string;
  profile_analysis: string | null;
  onboarding_complete: boolean;
}

const contentTypeColors: Record<string, string> = {
  Reel: "bg-pink-100 text-pink-700 border-pink-200",
  Carousel: "bg-blue-100 text-blue-700 border-blue-200",
  Story: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Static Post": "bg-green-100 text-green-700 border-green-200",
  Live: "bg-red-100 text-red-700 border-red-200",
  Collab: "bg-purple-100 text-purple-700 border-purple-200",
};

export default function Dashboard() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [generating, setGenerating] = useState(false);
  const [loadingIdeas, setLoadingIdeas] = useState(true);
  const [activeTab, setActiveTab] = useState<"ideas" | "saved">("ideas");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    loadProfile();
    loadIdeas();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await profileApi.getProfile();
      setProfile(res.data);
    } catch {
      navigate("/onboarding");
    }
  };

  const loadIdeas = async () => {
    setLoadingIdeas(true);
    try {
      const res = await ideasApi.getIdeas(false);
      setIdeas(res.data);
    } catch {
      toast.error("Failed to load ideas.");
    } finally {
      setLoadingIdeas(false);
    }
  };

  const generateIdeas = async () => {
    if (!profile) return;
    setGenerating(true);
    try {
      const res = await aiApi.generateIdeas({
        niche: profile.niche,
        instagram_handle: profile.instagram_handle,
        profile_analysis: profile.profile_analysis || undefined,
        count: 6,
      });
      setIdeas((prev) => [...res.data, ...prev]);
      toast.success("6 fresh content ideas generated!");
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Failed to generate ideas.";
      if (msg.includes("OPENAI_API_KEY")) {
        toast.error("OpenAI API key not configured. Please add it in settings.");
      } else {
        toast.error(msg);
      }
    } finally {
      setGenerating(false);
    }
  };

  const toggleSave = async (idea: Idea) => {
    try {
      await ideasApi.toggleSave(idea.id, !idea.is_saved);
      setIdeas((prev) =>
        prev.map((i) => (i.id === idea.id ? { ...i, is_saved: !i.is_saved } : i))
      );
      toast.success(idea.is_saved ? "Removed from saved" : "Idea saved!");
    } catch {
      toast.error("Failed to update idea.");
    }
  };

  const deleteIdea = async (id: number) => {
    try {
      await ideasApi.deleteIdea(id);
      setIdeas((prev) => prev.filter((i) => i.id !== id));
      toast.success("Idea deleted.");
    } catch {
      toast.error("Failed to delete idea.");
    }
  };

  const parseHashtags = (raw: string): string[] => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const displayedIdeas = activeTab === "saved" ? ideas.filter((i) => i.is_saved) : ideas;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-200",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="flex items-center gap-2 px-6 py-5 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-base text-sidebar-foreground">influ.ai</span>
        </div>

        {/* Profile info */}
        {profile && (
          <div className="px-4 py-4 border-b border-sidebar-border">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-accent">
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                <Instagram className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-sidebar-foreground truncate">@{profile.instagram_handle}</p>
                <Badge variant="secondary" className="text-xs capitalize mt-0.5">{profile.niche}</Badge>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <button
            onClick={() => { setActiveTab("ideas"); setSidebarOpen(false); }}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
              activeTab === "ideas"
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            )}
          >
            <Lightbulb className="w-4 h-4" />
            All Ideas
            {ideas.length > 0 && (
              <span className="ml-auto text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                {ideas.length}
              </span>
            )}
          </button>
          <button
            onClick={() => { setActiveTab("saved"); setSidebarOpen(false); }}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
              activeTab === "saved"
                ? "bg-sidebar-primary text-sidebar-primary-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            )}
          >
            <BookMarked className="w-4 h-4" />
            Saved Ideas
            {ideas.filter((i) => i.is_saved).length > 0 && (
              <span className="ml-auto text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                {ideas.filter((i) => i.is_saved).length}
              </span>
            )}
          </button>
          <button
            onClick={() => navigate("/profile")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            <User className="w-4 h-4" />
            Profile Settings
          </button>
        </nav>

        {/* User + Logout */}
        <div className="px-3 py-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-sidebar-foreground truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 lg:ml-64 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-accent"
              onClick={() => setSidebarOpen(true)}
            >
              <div className="space-y-1">
                <div className="w-5 h-0.5 bg-foreground" />
                <div className="w-5 h-0.5 bg-foreground" />
                <div className="w-5 h-0.5 bg-foreground" />
              </div>
            </button>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                {activeTab === "ideas" ? "Content Ideas" : "Saved Ideas"}
              </h1>
              {profile && (
                <p className="text-sm text-muted-foreground capitalize">
                  {profile.niche} · @{profile.instagram_handle}
                </p>
              )}
            </div>
          </div>
          <Button
            onClick={generateIdeas}
            disabled={generating}
            className="shadow-sm shadow-primary/20"
          >
            {generating ? (
              <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Generating...</>
            ) : (
              <><Sparkles className="w-4 h-4 mr-2" /> Generate Ideas</>
            )}
          </Button>
        </header>

        <div className="p-6">
          {/* Generate CTA banner (empty state) */}
          {!loadingIdeas && ideas.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">Ready to generate your first ideas?</h2>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                Click the button below and our AI will research trends and create personalized content ideas for your niche.
              </p>
              <Button size="lg" onClick={generateIdeas} disabled={generating} className="shadow-lg shadow-primary/20">
                {generating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
                Generate My First Ideas
              </Button>
            </div>
          )}

          {/* Saved tab empty state */}
          {!loadingIdeas && activeTab === "saved" && ideas.filter((i) => i.is_saved).length === 0 && ideas.length > 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookMarked className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">No saved ideas yet</h2>
              <p className="text-muted-foreground mb-4">
                Bookmark ideas from your list to save them here for later.
              </p>
              <Button variant="outline" onClick={() => setActiveTab("ideas")}>
                View All Ideas
              </Button>
            </div>
          )}

          {/* Loading skeleton */}
          {loadingIdeas && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-5 animate-pulse">
                  <div className="h-4 bg-muted rounded w-1/3 mb-3" />
                  <div className="h-5 bg-muted rounded w-3/4 mb-3" />
                  <div className="h-3 bg-muted rounded w-full mb-2" />
                  <div className="h-3 bg-muted rounded w-5/6" />
                </div>
              ))}
            </div>
          )}

          {/* Ideas grid */}
          {!loadingIdeas && displayedIdeas.length > 0 && (
            <>
              {activeTab === "ideas" && (
                <div className="flex items-center justify-between mb-5">
                  <p className="text-sm text-muted-foreground">
                    {ideas.length} idea{ideas.length !== 1 ? "s" : ""} generated
                  </p>
                  <Button variant="outline" size="sm" onClick={generateIdeas} disabled={generating}>
                    <RefreshCw className={cn("w-3.5 h-3.5 mr-1.5", generating && "animate-spin")} />
                    Generate More
                  </Button>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {displayedIdeas.map((idea) => {
                  const hashtags = parseHashtags(idea.hashtags || "[]");
                  const typeColor = contentTypeColors[idea.content_type] || "bg-gray-100 text-gray-700 border-gray-200";
                  return (
                    <Card
                      key={idea.id}
                      className={cn(
                        "border rounded-2xl hover:shadow-md transition-all duration-200 group",
                        idea.is_saved ? "border-primary/40 bg-primary/5" : "border-border"
                      )}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <Badge
                            variant="outline"
                            className={cn("text-xs font-semibold border", typeColor)}
                          >
                            {idea.content_type}
                          </Badge>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => toggleSave(idea)}
                              className={cn(
                                "p-1.5 rounded-lg transition-colors",
                                idea.is_saved
                                  ? "text-primary bg-primary/10"
                                  : "text-muted-foreground hover:text-primary hover:bg-primary/10"
                              )}
                              title={idea.is_saved ? "Unsave" : "Save"}
                            >
                              <BookMarked className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteIdea(idea.id)}
                              className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <CardTitle className="text-base font-semibold text-foreground leading-snug mt-2">
                          {idea.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {idea.description}
                        </p>
                        {hashtags.length > 0 && (
                          <>
                            <Separator className="mb-3" />
                            <div className="flex items-start gap-1.5">
                              <Hash className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                              <p className="text-xs text-primary/80 leading-relaxed">
                                {hashtags.slice(0, 5).map((h) => `#${h}`).join(" ")}
                              </p>
                            </div>
                          </>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
