import { useState, useRef, useEffect } from "react";
import { SITE_IMAGE_SLOTS, uploadSiteImage, resetSiteImage, useGallery, uploadGalleryImage, deleteGalleryImage, useSiteImage } from "@/lib/use-site-images";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";
import { LogOut, Upload, Trash2, RefreshCw, ImageIcon, Shield, Plus, X } from "lucide-react";

const ADMIN_USER = "toughforce";
const ADMIN_PASS = "toughforce26";
const SESSION_KEY = "tf_admin_session";

function isLoggedIn() {
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, "1");
      onLogin();
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-4">
            <Shield className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground text-sm mt-1">Tough Force Security CMS</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="bg-background"
              autoComplete="username"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="bg-background"
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Sign In
          </Button>
        </form>
      </div>
    </div>
  );
}

function SiteImageCard({ slot }: { slot: typeof SITE_IMAGE_SLOTS[0] }) {
  const currentUrl = useSiteImage(slot.key);
  const [uploading, setUploading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadSiteImage(slot.key, file);
      toast({ title: "Image updated", description: `${slot.label} has been replaced.` });
    } catch (err) {
      toast({ title: "Upload failed", description: "Check Firebase Storage rules.", variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleReset = async () => {
    setResetting(true);
    try {
      await resetSiteImage(slot.key);
      toast({ title: "Reset to default", description: `${slot.label} restored.` });
    } catch {
      toast({ title: "Reset failed", variant: "destructive" });
    } finally {
      setResetting(false);
    }
  };

  const isCustom = currentUrl !== slot.defaultUrl;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="relative h-44 bg-secondary overflow-hidden">
        <img
          src={currentUrl}
          alt={slot.label}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/about-team.png";
          }}
        />
        {isCustom && (
          <span className="absolute top-2 right-2 bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded">
            CUSTOM
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="mb-1">
          <h3 className="text-sm font-semibold text-foreground">{slot.label}</h3>
          <p className="text-xs text-muted-foreground">{slot.section}</p>
        </div>
        <div className="flex gap-2 mt-3">
          <Button
            size="sm"
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground text-xs"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? (
              <RefreshCw className="h-3 w-3 animate-spin mr-1" />
            ) : (
              <Upload className="h-3 w-3 mr-1" />
            )}
            {uploading ? "Uploading…" : "Replace"}
          </Button>
          {isCustom && (
            <Button
              size="sm"
              variant="outline"
              className="text-xs border-border hover:bg-destructive/10 hover:text-destructive"
              disabled={resetting}
              onClick={handleReset}
              title="Reset to default"
            >
              {resetting ? <RefreshCw className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
            </Button>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      </div>
    </div>
  );
}

function GalleryManager() {
  const images = useGallery();
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadGalleryImage(file, caption.trim());
      setCaption("");
      toast({ title: "Image added to gallery" });
    } catch {
      toast({ title: "Upload failed", description: "Check Firebase Storage rules.", variant: "destructive" });
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteGalleryImage(id);
      toast({ title: "Image removed from gallery" });
    } catch {
      toast({ title: "Delete failed", variant: "destructive" });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border rounded-lg p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Add Image to Gallery</h3>
        <div className="space-y-3">
          <div>
            <Label htmlFor="caption" className="text-xs mb-1 block">Caption (optional)</Label>
            <Input
              id="caption"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Security team at Westlands site"
              className="bg-background text-sm"
            />
          </div>
          <Button
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? (
              <><RefreshCw className="h-4 w-4 animate-spin mr-2" />Uploading…</>
            ) : (
              <><Plus className="h-4 w-4 mr-2" />Select & Upload Image</>
            )}
          </Button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </div>
      </div>

      {images.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-card border border-border rounded-lg">
          <ImageIcon className="h-10 w-10 text-muted-foreground/30 mb-3" />
          <p className="text-muted-foreground font-medium">Gallery is empty</p>
          <p className="text-muted-foreground/60 text-sm mt-1">Upload images above to add them to the gallery.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="group relative bg-card border border-border rounded-lg overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img src={img.url} alt={img.caption || "Gallery"} className="w-full h-full object-cover" />
              </div>
              {img.caption && (
                <p className="px-3 py-2 text-xs text-muted-foreground truncate">{img.caption}</p>
              )}
              <button
                onClick={() => handleDelete(img.id)}
                disabled={deletingId === img.id}
                className="absolute top-2 right-2 bg-black/70 text-white rounded-md p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive"
                title="Delete image"
              >
                {deletingId === img.id ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Trash2 className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-primary" />
          <div>
            <h1 className="text-sm font-bold text-foreground">Tough Force CMS</h1>
            <p className="text-xs text-muted-foreground">Content Manager</p>
          </div>
        </div>
        <Button
          size="sm"
          variant="ghost"
          onClick={onLogout}
          className="text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-4 w-4 mr-1" />
          Sign out
        </Button>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-8 max-w-6xl">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground">Image Manager</h2>
          <p className="text-muted-foreground text-sm mt-1">
            Replace site images or add photos to the public gallery. Changes go live instantly.
          </p>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3 text-amber-400 text-xs mb-6">
          <strong>Firebase setup required:</strong> Make sure your Firebase Storage and Realtime Database rules allow public read/write. See Firebase Console → Rules.
        </div>

        <Tabs defaultValue="site-images">
          <TabsList className="mb-6">
            <TabsTrigger value="site-images">Site Images</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
          </TabsList>

          <TabsContent value="site-images">
            <p className="text-sm text-muted-foreground mb-5">
              These images appear on specific pages of the website. Click <strong>Replace</strong> to upload a new version.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SITE_IMAGE_SLOTS.map((slot) => (
                <SiteImageCard key={slot.key} slot={slot} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="gallery">
            <p className="text-sm text-muted-foreground mb-5">
              Gallery images appear on the public <strong>/gallery</strong> page. Add as many as you like.
            </p>
            <GalleryManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setLoggedIn(false);
  };

  return (
    <>
      {loggedIn ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={() => setLoggedIn(true)} />
      )}
      <Toaster />
    </>
  );
}
