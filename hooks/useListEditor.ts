"use client";

import { useRef, useState } from "react";
import { getNextListIds } from "@/components/feature/list-editor";
import { List, ListItem } from "@/lib/types/bookmark";

export const defaultListCard: List = {
  id: 1,
  title: "",
  items: [
    {
      id: 1,
      value: "",
    },
  ],
};

function createEmptyItem(id: number): ListItem {
  return {
    id,
    value: "",
  };
}

function createEmptyCard(cardId: number, itemId: number): List {
  return {
    id: cardId,
    title: "",
    items: [createEmptyItem(itemId)],
  };
}

export function useListEditor(initialCards: List[]) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cards, setCards] = useState(initialCards);
  const nextIdsRef = useRef(getNextListIds(initialCards));

  const updateTitle = (cardId: number, value: string) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId ? { ...card, title: value } : card,
      ),
    );
  };

  const updateItem = (cardId: number, itemId: number, value: string) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              items: card.items?.map((item) =>
                item.id === itemId ? { ...item, value } : item,
              ),
            }
          : card,
      ),
    );
  };

  const toggleItemChecked = (
    cardId: number,
    itemId: number,
    checked: boolean,
  ) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              items: card.items?.map((item) =>
                item.id === itemId ? { ...item, checked } : item,
              ),
            }
          : card,
      ),
    );
  };

  const addCard = () => {
    const cardId = nextIdsRef.current.nextCardId++;
    const itemId = nextIdsRef.current.nextItemId++;

    setCards((currentCards) => [
      ...currentCards,
      createEmptyCard(cardId, itemId),
    ]);
  };

  const removeCard = (cardId: number) => {
    setCards((currentCards) =>
      currentCards.length === 1
        ? currentCards
        : currentCards.filter((card) => card.id !== cardId),
    );
  };

  const addItem = (cardId: number) => {
    const itemId = nextIdsRef.current.nextItemId++;

    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              items: [...(card.items ?? []), createEmptyItem(itemId)],
            }
          : card,
      ),
    );
  };

  const removeItem = (cardId: number, itemId: number) => {
    setCards((currentCards) =>
      currentCards.map((card) => {
        if (card.id !== cardId || (card.items?.length ?? 0) === 1) {
          return card;
        }

        return {
          ...card,
          items: card.items?.filter((item) => item.id !== itemId),
        };
      }),
    );
  };

  const hasEmptyFields = cards.some((card) => !card.title);

  return {
    cards,
    updateTitle,
    updateItem,
    toggleItemChecked,
    addCard,
    removeCard,
    addItem,
    removeItem,
    setCards,
    hasEmptyFields,
    isSubmitting,
    setIsSubmitting,
  };
}
