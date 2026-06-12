import { List } from "@/lib/types/bookmark";

export function getNextListIds(cards: List[]) {
  const nextCardId =
    cards.reduce((maxId, card) => Math.max(maxId, card.id), 0) + 1;
  const nextItemId =
    cards.reduce(
      (maxId, card) =>
        Math.max(maxId, ...(card.items?.map((item) => item.id ?? 0) ?? [])),
      0,
    ) + 1;

  return { nextCardId, nextItemId };
}
