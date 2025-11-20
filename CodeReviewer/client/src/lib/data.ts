import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const initialData = {
  "Fiction": [
    {
      "title": "The Name of the Wind",
      "desc": "A fantasy novel by Patrick Rothfuss following the life of Kvothe.",
      "tags": ["Fantasy", "Adventure"]
    },
    {
      "title": "1984",
      "desc": "Orwell’s dystopian masterpiece about surveillance and control.",
      "tags": ["Dystopia", "Political", "Psychological"]
    }
  ],
  "Video Games": [
    {
      "title": "Disco Elysium",
      "desc": "A detective RPG exploring philosophy and identity.",
      "tags": ["RPG", "Mystery", "Psychological"]
    },
    {
      "title": "Baldur’s Gate 3",
      "desc": "An epic fantasy RPG by Larian Studios.",
      "tags": ["Fantasy", "Action", "Adventure"]
    }
  ],
  "Visual Novels": [
    {
      "title": "The House in Fata Morgana",
      "desc": "A gothic suspense tale set in a cursed mansion. \"The House in Fata Morgana\" is a full-length visual novel spanning nearly a millennium that deals in tragedy, human nature, and insanity.",
      "tags": ["Gothic", "Mystery"]
    }
  ],
  "Anime": [
    {
      "title": "Attack on Titan",
      "desc": "Dark fantasy anime about survival.",
      "tags": ["Action", "Drama"]
    }
  ],
  "Manga": [
    {
      "title": "Berserk",
      "desc": "A dark fantasy manga exploring fate and struggle.",
      "tags": ["Action", "Dark Fantasy"]
    },
    {
      "title": "Your Lie in April",
      "desc": "A touching romance story centered around music and youth.",
      "tags": ["Romance", "Slice of Life"]
    }
  ],
  "Movies": [
    {
      "title": "Inception",
      "desc": "A dream thriller exploring reality and memory.",
      "tags": ["Sci-Fi", "Action"]
    },
    {
      "title": "Morbius",
      "desc": "A superhero movie about a scientist turned vampire anti-hero.",
      "tags": ["Superhero", "Horror"]
    }
  ]
};

export type Category = keyof typeof initialData;
export type Entry = {
  title: string;
  desc: string;
  tags: string[];
};
