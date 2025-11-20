import { useState } from "react";
import { Category } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BookOpen, Gamepad2, Monitor, Clapperboard, Tv, ScrollText, Hash, Settings, Plus, Trash2, HelpCircle, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { AVAILABLE_ICONS } from "@/pages/settings";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SidebarProps {
  categories: Category[];
  activeCategory: Category | "all";
  onSelectCategory: (category: Category | "all") => void;
  onAddCategory: (category: string, icon: string) => void;
  onDeleteCategory: (category: string) => void;
  onMoveCategory: (index: number, direction: 'up' | 'down') => void;
  categoryIcons: Record<string, string>;
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Sidebar({ categories, activeCategory, onSelectCategory, onAddCategory, onDeleteCategory, onMoveCategory, categoryIcons, currentPath, onNavigate }: SidebarProps) {
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryIcon, setNewCategoryIcon] = useState("hash");

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      onAddCategory(newCategoryName.trim(), newCategoryIcon);
      setNewCategoryName("");
      setNewCategoryIcon("hash");
      setIsAddingCategory(false);
    }
  };

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex-shrink-0 h-screen overflow-y-auto fixed left-0 top-0 z-10 flex flex-col">
      <div className="p-6 cursor-pointer" onClick={() => onNavigate("/")}>
        <h1 className="text-xl font-bold text-sidebar-primary flex items-center gap-2">
          <BookOpen className="w-6 h-6" />
          ReadList
        </h1>
        <p className="text-xs text-sidebar-foreground mt-2 opacity-60">Your personal database</p>
      </div>

      <nav className="px-4 space-y-1 flex-1">
        <button
          onClick={() => {
            onNavigate("/");
            onSelectCategory("all");
          }}
          className={cn(
            "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-3",
            currentPath === "/" && activeCategory === "all"
              ? "bg-sidebar-accent text-sidebar-primary"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
          )}
        >
          <Hash className="w-4 h-4 opacity-70" />
          All Collections
        </button>

        <div className="pt-6 pb-2 px-3 flex items-center justify-between text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider group">
          <span>Categories</span>
          <Dialog open={isAddingCategory} onOpenChange={setIsAddingCategory}>
            <DialogTrigger asChild>
              <button className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary">
                <Plus className="w-3 h-3" />
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-card border-border">
              <DialogHeader>
                <DialogTitle>Add New Category</DialogTitle>
              </DialogHeader>
              <div className="py-4 grid gap-4">
                <Input
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Category Name (e.g. Podcasts)"
                  className="col-span-3"
                />
                <Select
                    value={newCategoryIcon}
                    onValueChange={setNewCategoryIcon}
                  >
                    <SelectTrigger className="w-full">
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
              <DialogFooter>
                <Button onClick={handleAddCategory}>Create Category</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {categories.map((category, idx) => {
          // Get icon from settings or default
          const iconName = categoryIcons[category] || "hash";
          const Icon = AVAILABLE_ICONS[iconName as keyof typeof AVAILABLE_ICONS] || Hash;
          
          return (
            <div key={category} className="group relative flex items-center">
              <button
                onClick={() => {
                  onNavigate("/");
                  onSelectCategory(category);
                }}
                className={cn(
                  "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-3 pr-16",
                  currentPath === "/" && activeCategory === category
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <Icon className="w-4 h-4 opacity-70" />
                <span className="truncate">{category}</span>
              </button>
              
              <div className="absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5 bg-sidebar shadow-sm rounded">
                <button 
                   onClick={(e) => { e.stopPropagation(); onMoveCategory(idx, 'up'); }}
                   disabled={idx === 0}
                   className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  <ChevronUp className="w-3 h-3" />
                </button>
                <button 
                   onClick={(e) => { e.stopPropagation(); onMoveCategory(idx, 'down'); }}
                   disabled={idx === categories.length - 1}
                   className="p-1 text-muted-foreground hover:text-foreground disabled:opacity-30"
                >
                  <ChevronDown className="w-3 h-3" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    if(confirm(`Delete category "${category}" and all its items?`)) {
                      onDeleteCategory(category);
                    }
                  }}
                  className="p-1 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border mt-auto space-y-1">
        <button 
          onClick={() => onNavigate("/help")}
          className={cn(
            "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-3",
            currentPath === "/help"
              ? "bg-sidebar-accent text-sidebar-primary"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground opacity-70 hover:opacity-100"
          )}
        >
          <HelpCircle className="w-4 h-4" />
          Help & Tutorial
        </button>
        
        <button 
          onClick={() => onNavigate("/settings")}
          className={cn(
            "w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-3",
            currentPath === "/settings"
              ? "bg-sidebar-accent text-sidebar-primary"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground opacity-70 hover:opacity-100"
          )}
        >
          <Settings className="w-4 h-4" />
          Settings
        </button>
      </div>
    </aside>
  );
}
