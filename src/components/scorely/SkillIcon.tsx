import { Headphones, BookOpen, PenLine, Mic, ClipboardList } from "lucide-react";
import type { Skill } from "@/data/mock";
const map = { Listening: Headphones, Reading: BookOpen, Writing: PenLine, Speaking: Mic, Mock: ClipboardList };
export function SkillIcon({ skill, className = "h-4 w-4" }: { skill: Skill | "Mock"; className?: string }) {
  const I = map[skill];
  return <I className={className} />;
}
