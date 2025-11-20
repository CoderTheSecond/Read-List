import { BookOpen, Plus, Trash2, Pencil, Menu, Hash, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Help() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
          <HelpCircle className="w-8 h-8 text-primary" />
          Help & Tutorial
        </h1>
        <p className="text-muted-foreground">Learn how to manage your personal ReadList database.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary" />
              Adding Entries
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              Click the large floating <strong>(+)</strong> button in the bottom right corner of the screen.
            </p>
            <p>
              Fill in the details:
              <ul className="list-disc list-inside ml-2 mt-1 space-y-1">
                <li><strong>Title:</strong> Name of the book, movie, or game.</li>
                <li><strong>Category:</strong> Choose where it belongs.</li>
                <li><strong>Tags:</strong> Add genres separated by commas (e.g. "Fantasy, RPG").</li>
                <li><strong>Description:</strong> A short summary or your thoughts.</li>
              </ul>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Menu className="w-5 h-5 text-primary" />
              Managing Categories
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              In the sidebar, hover over the <strong>CATEGORIES</strong> label to see a small (+) button. Click it to create a new category like "Podcasts" or "Comics".
            </p>
            <p>
              To <strong>delete</strong> a category, hover over its name in the sidebar and click the trash icon.
              <br />
              <span className="text-destructive text-xs">Warning: This deletes all items inside that category!</span>
            </p>
            <p>
              To change a category's <strong>icon</strong>, go to the Settings page.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pencil className="w-5 h-5 text-primary" />
              Editing & Deleting Items
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              Hover over any item card in the grid. You will see two buttons appear in the top-right corner:
            </p>
            <ul className="list-disc list-inside ml-2 mt-1 space-y-1">
              <li><strong className="text-foreground"><Pencil className="w-3 h-3 inline mr-1" /> Edit:</strong> Change the title, description, or move it to another category.</li>
              <li><strong className="text-destructive"><Trash2 className="w-3 h-3 inline mr-1" /> Delete:</strong> Permanently remove the item.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary" />
              Tags & Genres
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              Tags help you filter and identify the genre of your content.
            </p>
            <p>
              You can manage your library of common tags in the <strong>Settings</strong> page. This helps keep your spelling consistent (e.g., always using "Sci-Fi" instead of "Science Fiction").
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
