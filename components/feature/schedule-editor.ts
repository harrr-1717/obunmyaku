import { Schedule } from "@/lib/types/bookmark";
export type ScheduleItemField = "icon" | "startTime" | "endTime" | "title";

export function getNextScheduleIds(cards: Schedule[]) {
  const nextCardId =
    cards.reduce((maxId, card) => Math.max(maxId, card.id), 0) + 1;
  const nextItemId =
    cards.reduce(
      (maxId, card) => Math.max(maxId, ...card.items.map((item) => item.id)),
      0,
    ) + 1;

  return { nextCardId, nextItemId };
}
