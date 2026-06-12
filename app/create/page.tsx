"use client";

import { InformationEditCard } from "@/components/feature/InformationEditCard";
import { ListEditCard } from "@/components/feature/ListEditCard";
import { ScheduleEditCard } from "@/components/feature/ScheduleEditCard";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  defaultInformationCard,
  useInformationEditor,
} from "@/hooks/useInformationEditor";
import { defaultListCard, useListEditor } from "@/hooks/useListEditor";
import {
  defaultScheduleCard,
  useScheduleEditor,
} from "@/hooks/useScheduleEditor";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreatePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passcode, setPasscode] = useState("");
  const informationEditor = useInformationEditor(defaultInformationCard);
  const scheduleEditor = useScheduleEditor([defaultScheduleCard]);
  const listEditor = useListEditor([defaultListCard]);
  const router = useRouter();

  const handleCancel = () => {
    router.push("/");
  };

  const hasValidationErrors =
    informationEditor.hasEmptyFields ||
    scheduleEditor.hasEmptyFields ||
    listEditor.hasEmptyFields ||
    !passcode;

  const handleSave = async () => {
    setIsSubmitting(true);
    if (hasValidationErrors) return;

    try {
      const payload = {
        passcode,
        title: informationEditor.information.title ?? "",
        startDate: informationEditor.information.startDate ?? "",
        endDate: informationEditor.information.endDate ?? "",
        location: informationEditor.information.location ?? "",
        description: informationEditor.information.description ?? "",
        schedules: scheduleEditor.cards.map((schedule) => ({
          date: schedule.date,
          items: schedule.items.map((item) => ({
            icon: item.icon,
            startTime: item.startTime,
            endTime: item.endTime,
            title: item.title,
          })),
        })),
        lists: listEditor.cards.map((list) => ({
          title: list.title,
          items: (list.items ?? []).map((item) => ({
            value: item.value,
            checked: item.checked ?? false,
          })),
        })),
      };

      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Error create bookmark:", data.error);
        setIsSubmitting(false);
        return;
      }

      router.push(`/bookmark/${data.id}/information`);
    } catch (error) {
      console.error("Error create bookmark:", error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full md:flex md:justify-center">
      <form className="flex flex-col gap-4 p-6 md:w-1/2">
        <h1 className="text-2xl font-bold">概要</h1>
        <InformationEditCard
          information={informationEditor.information}
          onUpdateField={informationEditor.updateField}
          isSubmitting={isSubmitting}
        />
        <Separator />
        <h1 className="text-2xl font-bold">スケジュール</h1>
        <ScheduleEditCard
          cards={scheduleEditor.cards}
          onAddCard={scheduleEditor.addCard}
          onRemoveCard={scheduleEditor.removeCard}
          onAddItem={scheduleEditor.addItem}
          onRemoveItem={scheduleEditor.removeItem}
          onUpdateCardDate={scheduleEditor.updateCardDate}
          onUpdateItem={scheduleEditor.updateItem}
          isSubmitting={isSubmitting}
        />
        <Separator />
        <h1 className="text-2xl font-bold">何でもリスト</h1>
        <ListEditCard
          cards={listEditor.cards}
          onUpdateTitle={listEditor.updateTitle}
          onUpdateItem={listEditor.updateItem}
          onToggleItemChecked={listEditor.toggleItemChecked}
          onAddCard={listEditor.addCard}
          onRemoveCard={listEditor.removeCard}
          onAddItem={listEditor.addItem}
          onRemoveItem={listEditor.removeItem}
          isSubmitting={isSubmitting}
        />
        <Separator />
        <Field>
          <FieldLabel htmlFor="passcode">合言葉を入力</FieldLabel>
          <Input
            required
            aria-invalid={isSubmitting && !passcode}
            id="passcode"
            type="text"
            value={passcode}
            onChange={(event) => setPasscode(event.target.value)}
          />
        </Field>
        {isSubmitting && hasValidationErrors && (
          <p className="text-destructive text-end">未入力の項目があります。</p>
        )}
        <div className="flex justify-end gap-2">
          <Button variant="outline" type="button" onClick={handleCancel}>
            キャンセル
          </Button>
          <Button variant="default" type="button" onClick={handleSave}>
            保存
          </Button>
        </div>
      </form>
    </div>
  );
}
