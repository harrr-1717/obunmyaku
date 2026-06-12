"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Schedule } from "@/lib/types/bookmark";
import { Bus, Car, Circle, Plane, Plus, Ship, Train, X } from "lucide-react";

const transportOptions = [
  { value: "train", label: "電車", icon: Train },
  { value: "bus", label: "バス", icon: Bus },
  { value: "car", label: "車", icon: Car },
  { value: "plane", label: "飛行機", icon: Plane },
  { value: "ship", label: "船", icon: Ship },
  { value: "other", label: "その他", icon: Circle },
];

type ScheduleEditCardProps = {
  cards: Schedule[];
  onAddCard: () => void;
  onRemoveCard: (cardId: number) => void;
  onAddItem: (cardId: number) => void;
  onRemoveItem: (cardId: number, itemId: number) => void;
  onUpdateCardDate: (cardId: number, date: string) => void;
  onUpdateItem: (
    cardId: number,
    itemId: number,
    field: keyof Schedule["items"][number],
    value: string,
  ) => void;
  isSubmitting: boolean;
};

export function ScheduleEditCard({
  cards,
  onAddCard,
  onRemoveCard,
  onAddItem,
  onRemoveItem,
  onUpdateCardDate,
  onUpdateItem,
  isSubmitting,
}: ScheduleEditCardProps) {
  return (
    <>
      {cards.map((card) => (
        <Card key={card.id}>
          <CardHeader>
            <CardAction>
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={cards.length === 1}
                  onClick={() => onRemoveCard(card.id)}
                >
                  <X />
                </Button>
              </div>
            </CardAction>
          </CardHeader>
          <CardContent>
            <FieldSet className="gap-4">
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor={`input-schedule-date-${card.id}`}>
                    日程を入力<span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    required
                    aria-invalid={isSubmitting && !card.date}
                    id={`input-schedule-date-${card.id}`}
                    type="date"
                    value={card.date}
                    onChange={(event) =>
                      onUpdateCardDate(card.id, event.target.value)
                    }
                  />
                </Field>
              </FieldGroup>

              {card.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="flex-1 rounded-xl border p-4">
                    <FieldSet className="gap-4">
                      <FieldGroup>
                        <div className="grid gap-4 lg:grid-cols-2">
                          <Field>
                            <FieldLabel
                              htmlFor={`select-schedule-icon-${card.id}-${item.id}`}
                            >
                              移動手段を選択
                            </FieldLabel>
                            <Select
                              value={item.icon}
                              onValueChange={(value) =>
                                onUpdateItem(card.id, item.id, "icon", value)
                              }
                            >
                              <SelectTrigger
                                id={`select-schedule-icon-${card.id}-${item.id}`}
                              >
                                <SelectValue placeholder="移動手段を選択" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectGroup>
                                  {transportOptions.map(
                                    ({ value, label, icon: Icon }) => (
                                      <SelectItem key={value} value={value}>
                                        <Icon
                                          className="size-4"
                                          aria-hidden="true"
                                        />
                                        {label}
                                      </SelectItem>
                                    ),
                                  )}
                                </SelectGroup>
                              </SelectContent>
                            </Select>
                          </Field>
                          <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                            <Field className="min-w-0">
                              <FieldLabel
                                htmlFor={`input-schedule-start-time-${card.id}-${item.id}`}
                              >
                                開始時間を入力
                                <span className="text-destructive">*</span>
                              </FieldLabel>
                              <>
                                <Input
                                  required
                                  aria-invalid={isSubmitting && !item.startTime}
                                  id={`input-schedule-start-time-${card.id}-${item.id}`}
                                  type="time"
                                  value={item.startTime}
                                  onChange={(event) =>
                                    onUpdateItem(
                                      card.id,
                                      item.id,
                                      "startTime",
                                      event.target.value,
                                    )
                                  }
                                />
                              </>
                            </Field>
                            <span
                              aria-hidden="true"
                              className="hidden self-end pb-2 sm:block"
                            >
                              ～
                            </span>
                            <Field className="min-w-0">
                              <FieldLabel
                                htmlFor={`input-schedule-end-time-${card.id}-${item.id}`}
                              >
                                終了時間を入力
                              </FieldLabel>
                              <Input
                                id={`input-schedule-end-time-${card.id}-${item.id}`}
                                type="time"
                                value={item.endTime}
                                onChange={(event) =>
                                  onUpdateItem(
                                    card.id,
                                    item.id,
                                    "endTime",
                                    event.target.value,
                                  )
                                }
                              />
                            </Field>
                          </div>
                        </div>
                      </FieldGroup>
                      <FieldGroup>
                        <Field>
                          <FieldLabel
                            htmlFor={`input-schedule-title-${card.id}-${item.id}`}
                          >
                            スケジュールを入力
                            <span className="text-destructive">*</span>
                          </FieldLabel>
                          <Input
                            required
                            aria-invalid={isSubmitting && !item.title}
                            id={`input-schedule-title-${card.id}-${item.id}`}
                            type="text"
                            value={item.title}
                            onChange={(event) =>
                              onUpdateItem(
                                card.id,
                                item.id,
                                "title",
                                event.target.value,
                              )
                            }
                          />
                        </Field>
                      </FieldGroup>
                    </FieldSet>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="shrink-0 rounded-full"
                    aria-label="項目を削除"
                    disabled={card.items.length === 1}
                    onClick={() => onRemoveItem(card.id, item.id)}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              ))}
            </FieldSet>
          </CardContent>
          <CardFooter className="flex justify-center border-t-0">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="rounded-full"
              onClick={() => onAddItem(card.id)}
            >
              <Plus />
            </Button>
          </CardFooter>
        </Card>
      ))}

      <div className="flex justify-center">
        <Button
          type="button"
          variant="default"
          className="h-10 px-6 text-sm font-medium"
          onClick={onAddCard}
        >
          日程を追加する
        </Button>
      </div>
    </>
  );
}
