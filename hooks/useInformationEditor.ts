"use client";

import { useState } from "react";
import { PublicBookmark } from "@/lib/types/bookmark";

export const defaultInformationCard: PublicBookmark = {
  id: "",
  title: "",
  description: "",
  location: "",
  startDate: "",
  endDate: "",
};

export function useInformationEditor(initialData: PublicBookmark) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [information, setInformation] = useState(initialData);

  const updateField = (
    field: keyof PublicBookmark,
    value: PublicBookmark[keyof PublicBookmark],
  ) => {
    setInformation((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const hasEmptyFields = ["title", "startDate", "endDate", "location"].some(
    (field) => !information[field as keyof PublicBookmark],
  );

  return {
    information,
    updateField,
    setInformation,
    hasEmptyFields,
    isSubmitting,
    setIsSubmitting,
  };
}
