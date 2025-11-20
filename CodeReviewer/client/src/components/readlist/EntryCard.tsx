import { useState } from "react";
import { Entry } from "@/lib/data";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";

interface EntryCardProps {
  entry: Entry;
  category: string;
  genreColors?: Record<string, string>;
  onDelete: () => void;
  onEdit: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const DEFAULT_TAG_COLORS: Record<string, string> = {
  "action": "#ff4b4b",
  "adventure": "#ff944b",
  "fantasy": "#b347ff",
  "sci-fi": "#4bb8ff",
  "romance": "#ff66b2",
  "slice of life": "#91ff91",
  "horror": "#ff4040",
  "mystery": "#e0e05a",
  "psychological": "#9f4fff",
  "comedy": "#ffff7a",
  "drama": "#ff9a76",
  "political": "#ffaa00",
  "dark fantasy": "#5a2d91",
  "superhero": "#008cff",
  "gothic": "#a88fff",
  "rpg": "#008cff",
  "dystopia": "#5a2d91",
};

export function EntryCard({ entry, category, genreColors, onDelete, onEdit, onMoveUp, onMoveDown, isFirst, isLast }: EntryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Helper to determine if description is long enough to need expansion
  const isLong = entry.desc.length > 100;
  const displayDesc = isExpanded ? entry.desc : (isLong ? entry.desc.slice(0, 100) + "..." : entry.desc);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <Card className="relative group h-full bg-card hover:bg-accent/5 transition-all border-border hover:border-primary/40 flex flex-col">
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 z-10 bg-background/80 backdrop-blur-sm rounded-md p-1 shadow-sm">
          <div className="flex mr-2 border-r pr-2 gap-1">
             <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6 text-muted-foreground hover:text-foreground disabled:opacity-30"
              onClick={(e) => { e.stopPropagation(); onMoveUp(); }}
              disabled={isFirst}
              title="Move Up"
            >
              <ChevronUp className="h-3 w-3" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6 text-muted-foreground hover:text-foreground disabled:opacity-30"
              onClick={(e) => { e.stopPropagation(); onMoveDown(); }}
              disabled={isLast}
              title="Move Down"
            >
              <ChevronDown className="h-3 w-3" />
            </Button>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6 text-muted-foreground hover:text-primary"
            onClick={(e) => { e.stopPropagation(); onEdit(); }}
          >
            <Pencil className="h-3 w-3" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-6 w-6 text-muted-foreground hover:text-destructive"
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>

        <CardHeader className="pb-2 space-y-3">
          <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {entry.title}
            </CardTitle>
            <Badge variant="outline" className="text-[10px] uppercase opacity-50 shrink-0">
              {category}
            </Badge>
          </div>

          {/* Tags moved above description */}
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => {
              // Use user defined color or default or fallback
              // We apply the hex color as an inline style for the background with some opacity
              const colorHex = genreColors?.[tag] || DEFAULT_TAG_COLORS[tag.toLowerCase()] || "#a88fff";
              
              return (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full border font-medium transition-colors hover:brightness-110 cursor-default"
                  style={{ 
                    backgroundColor: `${colorHex}33`, // 20% opacity
                    color: colorHex,
                    borderColor: `${colorHex}4D` // 30% opacity
                  }}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </CardHeader>
        
        <CardContent className="mt-auto pt-0">
          <CardDescription className="text-sm text-muted-foreground leading-relaxed">
            {displayDesc}
            {isLong && (
               <button 
                 onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
                 className="ml-1 text-xs font-medium text-primary hover:underline inline-flex items-center"
               >
                 {isExpanded ? "Show Less" : "Read More"}
               </button>
            )}
          </CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
}
