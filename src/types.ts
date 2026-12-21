export type Card = {
  id: string;
  abbr: string;
  full: string;
  category: "web" | "accessibility" | "cloud" | "ai" | "security" | "networking";
  difficulty: 1 | 2 | 3;
  hint: string;
  explanation: string;
  source: { name: string; url: string; license: string };
  origin: "curated" | "ai";
  verified: boolean;
};