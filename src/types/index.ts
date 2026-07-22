export type CommandSection = "recently-opened" | "jump-to";

export interface CommandItem {
  id: string;
  label: string;
  section: CommandSection;
  meta?: string;
  icon: CommandIconId;
}

export type CommandIconId =
  | "gpt"
  | "fable"
  | "k3"
  | "pro"
  | "notes"
  | "design-system"
  | "roadmap";

export type PalettePhase = "closed" | "open" | "hover";
