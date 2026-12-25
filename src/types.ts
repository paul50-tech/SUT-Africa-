export type TabType = "home" | "lore";

export interface SacredTerm {
  term: string;
  language: string;
  meaning: string;
}

export interface LoreArticle {
  id: string;
  title: string;
  subtitle: string;
  category:
    | "Cosmology"
    | "Sacred Geography"
    | "Mythology"
    | "Sacred Flora & Fauna"
    | "Sacred Sites & Heritage";
  region: string;
  location: string;
  peoples: string[];
  summary: string;
  fullText: string[];
  sacredTerms: SacredTerm[];
  livingPractice: string;
  stewardshipNote: string;
  relatedProverb: {
    quote: string;
    source: string;
  };
  readTime: string;
  image: string;
}

export interface Proverb {
  id: string;
  quote: string;
  tribe: string;
  country: string;
  meaning: string;
  theme: "Unity" | "Nature & Earth" | "Wisdom" | "Community" | "Patience & Courage";
  pronunciationHint?: string;
}
