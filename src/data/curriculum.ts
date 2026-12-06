import { ModuleId, SectionContent } from "@/types/curriculum";
import { SECTIONS_CH1_2 } from "./sections-ch1-2";
import { SECTIONS_CH3_5 } from "./sections-ch3-5";
import { SECTIONS_CH7_9 } from "./sections-ch7-9";
import { SECTIONS_CH15 } from "./sections-ch15";

export const ALL_SECTIONS: SectionContent[] = [
  ...SECTIONS_CH1_2,
  ...SECTIONS_CH3_5,
  ...SECTIONS_CH7_9,
  ...SECTIONS_CH15,
];

export function getSectionsByModule(moduleId: ModuleId): SectionContent[] {
  return ALL_SECTIONS.filter((s) => s.moduleId === moduleId);
}

export function getSectionById(id: string): SectionContent | undefined {
  return ALL_SECTIONS.find((s) => s.id === id);
}
