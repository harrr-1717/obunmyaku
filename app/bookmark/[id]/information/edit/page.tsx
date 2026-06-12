"use client";

import { InformationEditCard } from "@/components/feature/InformationEditCard";
import { useBookmarkTitle } from "@/components/common/BookmarkTitleContext";
import { Button } from "@/components/ui/button";
import {
  defaultInformationCard,
  useInformationEditor,
} from "@/hooks/useInformationEditor";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function EditInformationPage() {
  const {
    information,
    updateField,
    setInformation,
    hasEmptyFields,
    isSubmitting,
    setIsSubmitting,
  } = useInformationEditor(defaultInformationCard);
  const { setTitle } = useBookmarkTitle();
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const handleBack = () => {
    router.push(`/bookmark/${params.id}/information`);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    if (hasEmptyFields) return;
    try {
      const { title, startDate, endDate, location, description } = information;
      const response = await fetch(`/api/bookmarks/${params.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          startDate,
          endDate,
          location,
          description,
        }),
      });

      if (response.status === 401) {
        router.push(`/join?id=${params.id}`);
        return;
      }

      if (!response.ok) {
        const data = await response.json();
        console.error("Error updating bookmark:", data.error);
        setIsSubmitting(false);
        return;
      }

      setTitle(title || "しおり");

      handleBack();
    } catch (error) {
      console.error("Error updating bookmark:", error);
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
        if (data?.data) setInformation(data.data);
      })
      .catch((error) => console.error("Error fetching bookmark:", error));
  }, [params.id, router, setInformation]);

  return (
    <div className="w-full">
      <form className="flex flex-col gap-4">
        <InformationEditCard
          information={information}
          onUpdateField={updateField}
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
