"use client";

import { useRef, useState } from "react";
import { getNextScheduleIds } from "@/components/feature/schedule-editor";
import { Schedule, ScheduleItem } from "@/lib/types/bookmark";

export const defaultScheduleCard: Schedule = {
  id: 1,
  date: "",
  items: [
    {
      id: 1,
      icon: "",
      startTime: "",
      endTime: "",
      title: "",
    },
  ],
};

function createEmptyItem(itemId: number): ScheduleItem {
  return {
    id: itemId,
    icon: "",
    startTime: "",
    endTime: "",
    title: "",
  };
}

export function useScheduleEditor(initialCards: Schedule[]) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cards, setCards] = useState(initialCards);
  const nextIdsRef = useRef(getNextScheduleIds(initialCards));

  const createCard = (): Schedule => {
    const cardId = nextIdsRef.current.nextCardId++;
    const itemId = nextIdsRef.current.nextItemId++;

    return {
      id: cardId,
      date: "",
      items: [createEmptyItem(itemId)],
    };
  };

  const createItem = () => {
    const itemId = nextIdsRef.current.nextItemId++;
    return createEmptyItem(itemId);
  };

  const addCard = () => {
    setCards((currentCards) => [...currentCards, createCard()]);
  };

  const removeCard = (cardId: number) => {
    setCards((currentCards) => {
      if (currentCards.length === 1) return currentCards;
      return currentCards.filter((card) => card.id !== cardId);
    });
  };

  const addItem = (cardId: number) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? { ...card, items: [...card.items, createItem()] }
          : card,
      ),
    );
  };

  const removeItem = (cardId: number, itemId: number) => {
    setCards((currentCards) =>
      currentCards.map((card) => {
        if (card.id !== cardId) return card;
        if (card.items.length === 1) return card;

        return {
          ...card,
          items: card.items.filter((item) => item.id !== itemId),
        };
      }),
    );
  };

  const updateCardDate = (cardId: number, date: string) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId ? { ...card, date } : card,
      ),
    );
  };

  const updateItem = (
    cardId: number,
    itemId: number,
    field: keyof ScheduleItem,
    value: string,
  ) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId
          ? {
              ...card,
              items: card.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item,
              ),
            }
          : card,
      ),
    );
  };

  const hasEmptyFields = cards.some(
    (card) =>
      !card.date || card.items.some((item) => !item.title || !item.startTime),
  );

  return {
    cards,
    addCard,
    removeCard,
    addItem,
    removeItem,
    updateCardDate,
    updateItem,
    setCards,
    hasEmptyFields,
    isSubmitting,
    setIsSubmitting,
  };
}
