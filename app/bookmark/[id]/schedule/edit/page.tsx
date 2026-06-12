"use client";

import { ScheduleEditCard } from "@/components/feature/ScheduleEditCard";
import { Button } from "@/components/ui/button";
import {
  defaultScheduleCard,
  useScheduleEditor,
} from "@/hooks/useScheduleEditor";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function EditSchedulePage() {
  const {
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
  } = useScheduleEditor([defaultScheduleCard]);
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const handleBack = () => {
    router.push(`/bookmark/${params.id}/schedule`);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    if (hasEmptyFields) return;
    try {
      const response = await fetch(`/api/bookmarks/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          schedules: cards.map((schedule) => ({
            date: schedule.date,
            items: schedule.items.map((item) => ({
              icon: item.icon,
              startTime: item.startTime,
              endTime: item.endTime,
              title: item.title,
            })),
          })),
        }),
      });

      if (response.status === 401) {
        router.push(`/join?id=${params.id}`);
        setIsSubmitting(false);
        return;
      }

      if (!response.ok) {
        const data = await response.json();
        console.error("Error updating schedules:", data.error);
        setIsSubmitting(false);
        return;
      }

      handleBack();
    } catch (error) {
      console.error("Error updating schedules:", error);
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetch(`/api/bookmarks/${params.id}`)
      .then((res) => {
        if (res.status === 401) {
          router.push(`/join?id=${params.id}`);
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.data?.schedules?.length > 0) {
          setCards(data.data.schedules);
        }
      })
      .catch((error) => console.error("Error fetching schedules:", error));
  }, [params.id, router, setCards]);

  return (
    <div className="w-full">
      <form className="flex flex-col gap-4">
        <ScheduleEditCard
          cards={cards}
          onAddCard={addCard}
          onRemoveCard={removeCard}
          onAddItem={addItem}
          onRemoveItem={removeItem}
          onUpdateCardDate={updateCardDate}
          onUpdateItem={updateItem}
          isSubmitting={isSubmitting}
        />
        {isSubmitting && hasEmptyFields && (
          <p className="text-destructive text-end">未入力の項目があります。</p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="outline" type="button" onClick={handleBack}>
            キャンセル
          </Button>
          <Button variant="default" type="button" onClick={handleSubmit}>
            保存
          </Button>
        </div>
      </form>
    </div>
  );
}
