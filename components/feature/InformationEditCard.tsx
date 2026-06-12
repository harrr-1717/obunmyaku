"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PublicBookmark } from "@/lib/types/bookmark";

type InformationEditCardProps = {
  information: PublicBookmark;
  onUpdateField: (
    field: keyof PublicBookmark,
    value: PublicBookmark[keyof PublicBookmark],
  ) => void;
  isSubmitting: boolean;
};

export function InformationEditCard({
  information,
  onUpdateField,
  isSubmitting,
}: InformationEditCardProps) {
  return (
    <>
      <Field>
        <FieldLabel htmlFor="input-title">
          タイトルを入力<span className="text-destructive">*</span>
        </FieldLabel>
        <Input
          aria-invalid={isSubmitting && !information.title}
          required
          id="input-title"
          type="text"
          value={information.title}
          onChange={(event) => onUpdateField("title", event.target.value)}
        />
      </Field>
      <Card>
        <CardContent>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel>日程を入力</FieldLabel>
                <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-end">
                  <div className="min-w-0">
                    <FieldLabel htmlFor="input-start-date">
                      開始日<span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      aria-invalid={isSubmitting && !information.startDate}
                      required
                      id="input-start-date"
                      type="date"
                      value={information.startDate}
                      onChange={(event) =>
                        onUpdateField("startDate", event.target.value)
                      }
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden self-end pb-2 sm:block"
                  >
                    ～
                  </span>
                  <div className="min-w-0">
                    <FieldLabel htmlFor="input-end-date">
                      終了日<span className="text-destructive">*</span>
                    </FieldLabel>
                    <Input
                      aria-invalid={isSubmitting && !information.endDate}
                      required
                      id="input-end-date"
                      type="date"
                      value={information.endDate}
                      onChange={(event) =>
                        onUpdateField("endDate", event.target.value)
                      }
                    />
                  </div>
                </div>
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="input-location">
                  場所を入力<span className="text-destructive">*</span>
                </FieldLabel>
                <Input
                  aria-invalid={isSubmitting && !information.location}
                  required
                  id="input-location"
                  value={information.location}
                  onChange={(event) =>
                    onUpdateField("location", event.target.value)
                  }
                />
              </Field>
            </FieldGroup>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="input-description">
                  フリースペースを入力
                </FieldLabel>
                <Textarea
                  id="input-description"
                  value={information.description}
                  onChange={(event) =>
                    onUpdateField("description", event.target.value)
                  }
                  className="resize-none"
                />
              </Field>
            </FieldGroup>
          </FieldSet>
        </CardContent>
      </Card>
    </>
  );
}
