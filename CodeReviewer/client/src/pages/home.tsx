import { useState, useEffect } from "react";
import { useLocation, Switch, Route } from "wouter";
import { initialData, Category, Entry } from "@/lib/data";
import { Sidebar } from "@/components/readlist/Sidebar";
import { EntryCard } from "@/components/readlist/EntryCard";
import { AddEntryDialog } from "@/components/readlist/AddEntryDialog";
import { EditEntryDialog } from "@/components/readlist/EditEntryDialog";
import Settings from "@/pages/settings";
import Help from "@/pages/help";
import { Input } from "@/components/ui/input";
import { Search, Shuffle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function Home() {
  const [location, setLocation] = useLocation();
  const [data, setData] = useState<Record<string, Entry[]>>(initialData);
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Random Pick State
  const [randomPick, setRandomPick] = useState<{ entry: Entry, category: string } | null>(null);
  
  // Settings State
  const [categoryIcons, setCategoryIcons] = useState<Record<string, string>>({
    "Fiction": "book",
    "Video Games": "game",
    "Visual Novels": "monitor",
    "Anime": "tv",
    "Manga": "scroll",
    "Movies": "movie"
  });
  
  const [genres, setGenres] = useState<string[]>([
    "Action", "Adventure", "Fantasy", "Sci-Fi", "Romance", "Slice of Life", 
    "Horror", "Mystery", "Psychological", "Comedy", "Drama", "Political", 
    "Dark Fantasy", "Superhero", "Gothic", "RPG", "Dystopia"
  ]);

  const [genreColors, setGenreColors] = useState<Record<string, string>>({
    "Action": "#ff4b4b",
    "Adventure": "#ff944b",
    "Fantasy": "#b347ff",
    "Sci-Fi": "#4bb8ff",
    "Romance": "#ff66b2",
    "Slice of Life": "#91ff91",
    "Horror": "#ff4040",
    "Mystery": "#e0e05a",
    "Psychological": "#9f4fff",
    "Comedy": "#ffff7a",
    "Drama": "#ff9a76",
    "Political": "#ffaa00",
    "Dark Fantasy": "#5a2d91",
    "Superhero": "#008cff",
    "Gothic": "#a88fff",
    "RPG": "#008cff",
    "Dystopia": "#5a2d91"
  });

  // Editing State
  const [editingEntry, setEditingEntry] = useState<{ entry: Entry, category: string } | null>(null);

  const categories = Object.keys(data) as Category[];

  const handleAddEntry = (category: Category, entry: Entry) => {
    setData((prev) => ({
      ...prev,
      [category]: [...(prev[category] || []), entry],
    }));
  };

  const handleDeleteEntry = (category: string, entryIndex: number) => {
    setData((prev) => {
      const newEntries = [...prev[category]];
      newEntries.splice(entryIndex, 1);
      return {
        ...prev,
        [category]: newEntries,
      };
    });
  };

  const handleMoveEntry = (category: string, entryIndex: number, direction: 'up' | 'down') => {
    setData((prev) => {
      const newEntries = [...prev[category]];
      if (direction === 'up' && entryIndex > 0) {
        [newEntries[entryIndex], newEntries[entryIndex - 1]] = [newEntries[entryIndex - 1], newEntries[entryIndex]];
      } else if (direction === 'down' && entryIndex < newEntries.length - 1) {
        [newEntries[entryIndex], newEntries[entryIndex + 1]] = [newEntries[entryIndex + 1], newEntries[entryIndex]];
      }
      return {
        ...prev,
        [category]: newEntries
      };
    });
  };

  const handleEditEntry = (oldCategory: string, newCategory: string, updatedEntry: Entry) => {
    setData((prev) => {
      let newOldCategoryEntries = [...prev[oldCategory]];
      const originalEntry = editingEntry?.entry;
      if (!originalEntry) return prev;

      const index = newOldCategoryEntries.findIndex(e => e === originalEntry);
      if (index !== -1) {
         newOldCategoryEntries.splice(index, 1);
      }

      const newState = {
        ...prev,
        [oldCategory]: newOldCategoryEntries,
      };

      if (!newState[newCategory]) newState[newCategory] = [];
      newState[newCategory] = [...newState[newCategory], updatedEntry];

      return newState;
    });
    setEditingEntry(null);
  };

  const handleAddCategory = (name: string, icon: string) => {
    if (!data[name]) {
      setData(prev => ({
        ...prev,
        [name]: []
      }));
      setCategoryIcons(prev => ({
        ...prev,
        [name]: icon
      }));
    }
  };

  const handleDeleteCategory = (name: string) => {
    setData(prev => {
      const newData = { ...prev };
      delete newData[name];
      return newData;
    });
    if (activeCategory === name) setActiveCategory("all");
  };

  const handleMoveCategory = (index: number, direction: 'up' | 'down') => {
    const newCategories = [...categories];
    if (direction === 'up' && index > 0) {
      [newCategories[index], newCategories[index - 1]] = [newCategories[index - 1], newCategories[index]];
    } else if (direction === 'down' && index < newCategories.length - 1) {
       [newCategories[index], newCategories[index + 1]] = [newCategories[index + 1], newCategories[index]];
    }
    
    // Reconstruct object order
    const newData: Record<string, Entry[]> = {};
    newCategories.forEach(cat => {
      newData[cat] = data[cat];
    });
    setData(newData);
  };

  // Filter logic
  const filteredData = categories.reduce((acc, cat) => {
    if (activeCategory !== "all" && activeCategory !== cat) return acc;

    const entries = data[cat].filter((entry) => {
      const searchLower = searchQuery.toLowerCase();
      return (
        entry.title.toLowerCase().includes(searchLower) ||
        entry.desc.toLowerCase().includes(searchLower) ||
        entry.tags.some((tag) => tag.toLowerCase().includes(searchLower))
      );
    });

    if (entries.length > 0) {
      acc[cat] = entries;
    }
    return acc;
  }, {} as Record<string, Entry[]>);

  const handleUpdateCategoryIcon = (category: string, iconName: string) => {
    setCategoryIcons(prev => ({
      ...prev,
      [category]: iconName
    }));
  };

  const handleAddGenre = (genre: string, color: string) => {
    if (!genres.includes(genre)) {
      setGenres(prev => [...prev, genre]);
      setGenreColors(prev => ({
        ...prev,
        [genre]: color
      }));
    }
  };

  const handleDeleteGenre = (genre: string) => {
    setGenres(prev => prev.filter(g => g !== genre));
  };

  const handleUpdateGenreColor = (genre: string, color: string) => {
    setGenreColors(prev => ({
      ...prev,
      [genre]: color
    }));
  };

  const handleRandomPick = () => {
    const allEntries: { entry: Entry, category: string }[] = [];
    Object.entries(data).forEach(([cat, entries]) => {
      entries.forEach(entry => {
        allEntries.push({ entry, category: cat });
      });
    });
    
    if (allEntries.length > 0) {
      const random = allEntries[Math.floor(Math.random() * allEntries.length)];
      setRandomPick(random);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans">
      {/* Sidebar */}
      <Sidebar
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onAddCategory={handleAddCategory}
        onDeleteCategory={handleDeleteCategory}
        onMoveCategory={handleMoveCategory}
        categoryIcons={categoryIcons}
        currentPath={location}
        onNavigate={setLocation}
      />

      {/* Main Content */}
      <main className="flex-1 ml-64 w-full relative">
        <Switch>
          <Route path="/">
            <div className="p-8 max-w-7xl mx-auto w-full pb-24">
              {/* Header / Search */}
              <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-2">
                    {activeCategory === "all" ? "All Collections" : activeCategory}
                    <Tooltip>
                      <TooltipTrigger>
                         <Info className="w-4 h-4 text-muted-foreground opacity-50 hover:opacity-100 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Usage: 69% of context window (not storage)</p>
                      </TooltipContent>
                    </Tooltip>
                  </h2>
                  <p className="text-muted-foreground mt-1">
                    Manage and track your reading, watching, and playing list.
                  </p>
                </div>
                
                <div className="flex gap-2 w-full md:w-auto items-center">
                   <Button variant="outline" onClick={handleRandomPick} className="gap-2 hidden md:flex">
                     <Shuffle className="w-4 h-4" />
                     Random Pick
                   </Button>
                   
                   <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search titles, tags..."
                      className="pl-10 bg-secondary/50 border-transparent focus:bg-background focus:border-primary transition-all"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Content Grid */}
              <div className="space-y-10">
                {Object.entries(filteredData).map(([category, entries]) => (
                  <section key={category} className="space-y-4">
                    {activeCategory === "all" && (
                      <h3 className="text-xl font-semibold text-primary/80 border-b border-border pb-2">
                        {category}
                      </h3>
                    )}
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {entries?.map((entry, idx) => (
                        <EntryCard 
                          key={`${category}-${entry.title}-${idx}`} 
                          entry={entry} 
                          category={category}
                          genreColors={genreColors}
                          onDelete={() => handleDeleteEntry(category, idx)}
                          onEdit={() => setEditingEntry({ entry, category })}
                          onMoveUp={() => handleMoveEntry(category, idx, 'up')}
                          onMoveDown={() => handleMoveEntry(category, idx, 'down')}
                          isFirst={idx === 0}
                          isLast={idx === entries.length - 1}
                        />
                      ))}
                    </div>
                  </section>
                ))}

                {Object.keys(filteredData).length === 0 && (
                  <div className="text-center py-20 text-muted-foreground">
                    <p>No entries found. {searchQuery ? "Try a different search." : "Start by adding some items!"}</p>
                  </div>
                )}
              </div>
            </div>
            <AddEntryDialog categories={categories} onAdd={handleAddEntry} activeCategory={activeCategory} />
          </Route>
          
          <Route path="/settings">
            <Settings 
              categories={categories} 
              categoryIcons={categoryIcons}
              onUpdateCategoryIcon={handleUpdateCategoryIcon}
              genres={genres}
              genreColors={genreColors}
              onAddGenre={handleAddGenre}
              onDeleteGenre={handleDeleteGenre}
              onUpdateGenreColor={handleUpdateGenreColor}
            />
          </Route>
          
          <Route path="/help">
            <Help />
          </Route>
        </Switch>
      </main>

      {editingEntry && (
        <EditEntryDialog 
          open={!!editingEntry} 
          onOpenChange={(open) => !open && setEditingEntry(null)}
          entry={editingEntry.entry}
          category={editingEntry.category}
          categories={categories}
          onEdit={handleEditEntry}
        />
      )}

      {/* Random Pick Modal */}
      <Dialog open={!!randomPick} onOpenChange={(open) => !open && setRandomPick(null)}>
        <DialogContent>
           <DialogHeader>
             <DialogTitle>Why not try this next?</DialogTitle>
             <DialogDescription>A random pick from your collection.</DialogDescription>
           </DialogHeader>
           {randomPick && (
             <div className="py-4">
               <h3 className="text-xl font-bold text-primary">{randomPick.entry.title}</h3>
               <Badge className="mt-2">{randomPick.category}</Badge>
               <p className="mt-4 text-muted-foreground">{randomPick.entry.desc}</p>
             </div>
           )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
