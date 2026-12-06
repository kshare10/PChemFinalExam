import { ModuleId, QuestionItem } from "@/types/curriculum";
import { QUESTIONS_GASES } from "./questions-gases";
import { QUESTIONS_THERMO } from "./questions-thermo";
import { QUESTIONS_ELECTRO } from "./questions-electro";
import { QUESTIONS_KINETICS } from "./questions-kinetics";

export const ALL_QUESTIONS: QuestionItem[] = [
  ...QUESTIONS_GASES,
  ...QUESTIONS_THERMO,
  ...QUESTIONS_ELECTRO,
  ...QUESTIONS_KINETICS,
];

export function getQuestionsByModule(moduleId: ModuleId): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.moduleId === moduleId);
}
