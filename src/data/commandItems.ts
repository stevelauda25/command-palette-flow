import type { CommandItem } from "../types";

export const COMMAND_ITEMS: CommandItem[] = [
  { id: "gpt", label: "GPT 5.6 Sol", section: "recently-opened", icon: "gpt" },
  { id: "fable", label: "Fable 5", section: "recently-opened", icon: "fable" },
  { id: "k3", label: "K3", section: "recently-opened", icon: "k3" },
  { id: "pro", label: "3.1 Pro", section: "recently-opened", icon: "pro" },
  {
    id: "notes",
    label: "Q3 planning notes",
    section: "jump-to",
    meta: "Edited 2h ago",
    icon: "notes",
  },
  {
    id: "design-system",
    label: "Design system",
    section: "jump-to",
    meta: "Edited yesterday",
    icon: "design-system",
  },
  {
    id: "roadmap",
    label: "Roadmap",
    section: "jump-to",
    meta: "Edited 3d ago",
    icon: "roadmap",
  },
];

export const SECTION_LABELS = {
  "recently-opened": "Recently opened",
  "jump-to": "Jump to",
} as const;
