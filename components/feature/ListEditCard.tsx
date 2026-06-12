"use client";

import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { List } from "@/lib/types/bookmark";

type ListEditCardProps = {
  cards: List[];
  onUpdateTitle: (cardId: number, value: string) => void;
  onUpdateItem: (cardId: number, itemId: number, value: string) => void;
  onToggleItemChecked: (
    cardId: number,
    itemId: number,
    checked: boolean,
  ) => void;
  onAddCard: () => void;
  onRemoveCard: (cardId: number) => void;
  onAddItem: (cardId: number) => void;
  onRemoveItem: (cardId: number, itemId: number) => void;
  isSubmitting: boolean;
};

export function ListEditCard({
  cards,
  onUpdateTitle,
  onUpdateItem,
  onToggleItemChecked,
  onAddCard,
  onRemoveCard,
  onAddItem,
  onRemoveItem,
  isSubmitting,
}: ListEditCardProps) {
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
                  <FieldLabel htmlFor={`list-title-${card.id}`}>
                    リストタイトルを入力
                    <span className="text-destructive">*</span>
                  </FieldLabel>
                  <Input
                    required
                    aria-invalid={isSubmitting && !card.title}
                    id={`list-title-${card.id}`}
                    type="text"
                    value={card.title}
                    onChange={(event) =>
                      onUpdateTitle(card.id, event.target.value)
                    }
                  />
                </Field>
                <div className="gap-4">
                  <Field>
                    <FieldLabel
                      htmlFor={`list-item-${card.id}-${card.items?.[0]?.id}`}
                    >
                      リストアイテムを入力
                    </FieldLabel>

                    <div className="flex flex-col gap-2">
                      {card.items?.map((item) => (
                        <div key={item.id} className="flex items-center gap-2">
                          <Checkbox
                            id={`list-item-checked-${card.id}-${item.id}`}
                            checked={!!item.checked}
                            onCheckedChange={(value) =>
                              onToggleItemChecked(
                                card.id,
                                item.id ?? 0,
                                value === true,
                              )
                            }
                          />
                          <Input
                            id={`list-item-${card.id}-${item.id}`}
                            type="text"
                            value={item.value}
                            onChange={(event) =>
                              onUpdateItem(
                                card.id,
                                item.id ?? 0,
                                event.target.value,
                              )
                            }
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="rounded-full"
                            aria-label="項目を削除"
                            disabled={card.items?.length === 1}
                            onClick={() => onRemoveItem(card.id, item.id ?? 0)}
                          >
                            <X />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </Field>
                </div>
              </FieldGroup>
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
          リストを追加する
        </Button>
      </div>
    </>
  );
}
