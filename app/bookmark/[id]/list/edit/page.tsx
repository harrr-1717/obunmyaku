"use client";

import { ListEditCard } from "@/components/feature/ListEditCard";
import { Button } from "@/components/ui/button";
import { defaultListCard, useListEditor } from "@/hooks/useListEditor";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function EditListPage() {
  const {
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
  } = useListEditor([defaultListCard]);
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const handleBack = () => {
    router.push(`/bookmark/${params.id}/list`);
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
          lists: cards.map((list) => ({
            title: list.title,
            items: (list.items ?? []).map((item) => ({
              value: item.value,
              checked: item.checked ?? false,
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
        console.error("Error updating lists:", data.error);
        setIsSubmitting(false);
        return;
      }

      handleBack();
    } catch (error) {
      console.error("Error updating lists:", error);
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
        if (data?.data?.lists?.length > 0) {
          setCards(data.data.lists);
        }
      })
      .catch((error) => console.error("Error fetching lists:", error));
  }, [params.id, router, setCards]);

  return (
    <div className="w-full">
      <form className="flex flex-col gap-4">
        <ListEditCard
          cards={cards}
          onUpdateTitle={updateTitle}
          onUpdateItem={updateItem}
          onToggleItemChecked={toggleItemChecked}
          onAddCard={addCard}
          onRemoveCard={removeCard}
          onAddItem={addItem}
          onRemoveItem={removeItem}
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
