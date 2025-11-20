import { useState, useEffect } from "react";
import { Moon, Sun, Check, Plus, X, Palette, BookOpen, Gamepad2, Monitor, Clapperboard, Tv, ScrollText, Hash, Music, Mic, Headphones, Image, FileText, Globe, Coffee, Star, Heart, Zap, Award, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "@/components/theme-provider";
import { Category } from "@/lib/data";

export const AVAILABLE_ICONS = {
  "book": BookOpen,
  "game": Gamepad2,
  "monitor": Monitor,
  "movie": Clapperboard,
  "tv": Tv,
  "scroll": ScrollText,
  "hash": Hash,
  "music": Music,
  "mic": Mic,
  "headphones": Headphones,
  "image": Image,
  "file": FileText,
  "globe": Globe,
  "coffee": Coffee,
  "star": Star,
  "heart": Heart,
  "zap": Zap,
  "award": Award,
  "bookmark": Bookmark
};

interface SettingsProps {
  categories: Category[];
  categoryIcons: Record<string, string>;
  onUpdateCategoryIcon: (category: string, iconName: string) => void;
  genres: string[];
  genreColors: Record<string, string>;
  onAddGenre: (genre: string, color: string) => void;
  onDeleteGenre: (genre: string) => void;
  onUpdateGenreColor: (genre: string, color: string) => void;
}

export default function Settings({ categories, categoryIcons, onUpdateCategoryIcon, genres, genreColors, onAddGenre, onDeleteGenre, onUpdateGenreColor }: SettingsProps) {
  const { theme, setTheme } = useTheme();
  const [newGenre, setNewGenre] = useState("");
  const [newGenreColor, setNewGenreColor] = useState("#a66bff"); // Default purple

  const handleAddGenre = () => {
    if (newGenre.trim()) {
      onAddGenre(newGenre.trim(), newGenreColor);
      setNewGenre("");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8 pb-24">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your preferences, categories, and genres.</p>
      </div>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Appearance
          </CardTitle>
          <CardDescription>Customize how the app looks.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-base">Theme</Label>
              <p className="text-sm text-muted-foreground">
                {theme === 'dark' ? 'Dark Mode is active' : 'Light Mode is active'}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4 text-muted-foreground" />
              <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
              />
              <Moon className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Icons */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Image className="w-5 h-5" />
            Category Icons
          </CardTitle>
          <CardDescription>Assign icons to your categories to make them easier to identify.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2">
            {categories.map((category) => {
              const currentIcon = categoryIcons[category] || "hash";
              const IconComponent = AVAILABLE_ICONS[currentIcon as keyof typeof AVAILABLE_ICONS] || Hash;

              return (
                <div key={category} className="flex items-center justify-between p-3 border rounded-lg bg-card/50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary rounded-md">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{category}</span>
                  </div>
                  
                  <Select
                    value={currentIcon}
                    onValueChange={(val) => onUpdateCategoryIcon(category, val)}
                  >
                    <SelectTrigger className="w-[140px] h-8 text-xs">
                      <SelectValue placeholder="Select Icon" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.keys(AVAILABLE_ICONS).map((iconKey) => (
                        <SelectItem key={iconKey} value={iconKey}>
                          <div className="flex items-center gap-2 capitalize">
                            {iconKey}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Genre Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="w-5 h-5" />
            Genre & Tag Library
          </CardTitle>
          <CardDescription>Manage the list of genres available for auto-completion and their colors.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex gap-2 items-end">
            <div className="flex-1 space-y-1">
              <Label className="text-xs">Genre Name</Label>
              <Input 
                placeholder="Add a new genre (e.g. Cyberpunk)" 
                value={newGenre}
                onChange={(e) => setNewGenre(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddGenre()}
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Color</Label>
              <div className="flex items-center gap-2">
                <Input 
                  type="color" 
                  value={newGenreColor}
                  onChange={(e) => setNewGenreColor(e.target.value)}
                  className="w-12 h-10 p-1 cursor-pointer"
                />
              </div>
            </div>
            <Button onClick={handleAddGenre} size="icon" className="h-10 w-10">
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {genres.map((genre) => (
              <div 
                key={genre} 
                className="flex items-center gap-2 border px-3 py-1.5 rounded-full text-sm group transition-colors bg-card hover:bg-accent"
                style={{ borderColor: genreColors[genre] || 'transparent' }}
              >
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: genreColors[genre] || '#888' }}
                />
                <span>{genre}</span>
                <input 
                  type="color"
                  className="w-0 h-0 opacity-0 absolute"
                  id={`color-${genre}`}
                  value={genreColors[genre] || '#888888'}
                  onChange={(e) => onUpdateGenreColor(genre, e.target.value)}
                />
                <div className="flex gap-1 ml-1 opacity-50 group-hover:opacity-100">
                   <label htmlFor={`color-${genre}`} className="cursor-pointer hover:text-primary">
                      <Palette className="w-3 h-3" />
                   </label>
                   <button 
                      onClick={() => onDeleteGenre(genre)}
                      className="hover:text-destructive"
                    >
                      <X className="w-3 h-3" />
                    </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
