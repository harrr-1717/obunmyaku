"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup } from "@/components/ui/field";
import { Item } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { List, ListItem } from "@/lib/types/bookmark";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type CheckboxListProps = {
  listId: number;
  items?: ListItem[];
  onCheckedChange: (
    listId: number,
    itemId: number | undefined,
    checked: boolean,
  ) => void;
};

const CheckboxList = (props: CheckboxListProps) => {
  const { listId, items, onCheckedChange } = props;

  return (
    <Card className="w-full p-6">
      <FieldGroup>
        {items?.map((item) => {
          return (
            <Field key={item.id} orientation="horizontal">
              <Checkbox
                id={String(item.id)}
                name={item.value}
                checked={Boolean(item.checked)}
                onCheckedChange={(checked) =>
                  onCheckedChange(listId, item.id, checked === true)
                }
              />
              <Label htmlFor={String(item.id)}>{item.value}</Label>
            </Field>
          );
        })}
      </FieldGroup>
    </Card>
  );
};

export default function ListPage() {
  const [lists, setLists] = useState<List[]>([]);
  const [selectedTab, setSelectedTab] = useState<string>("");
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const handleEdit = () => {
    router.push(`/bookmark/${params.id}/list/edit`);
  };

  const pickSelectedTab = (nextLists: List[], prevTab: string) => {
    const prevIndex = Number(prevTab);
    if (
      !Number.isNaN(prevIndex) &&
      prevIndex >= 0 &&
      prevIndex < nextLists.length
    ) {
      return String(prevIndex);
    }
    return "0";
  };

  const persistLists = async (nextLists: List[], previousLists: List[]) => {
    try {
      const res = await fetch(`/api/bookmarks/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lists: nextLists.map((list) => ({
            title: list.title,
            items: (list.items ?? []).map((item) => ({
              value: item.value ?? "",
              checked: item.checked ?? false,
            })),
          })),
        }),
      });

      if (res.status === 401) {
        router.push(`/join?id=${params.id}`);
        return;
      }

      if (!res.ok) {
        console.error("Error updating lists:", await res.json());
        setLists(previousLists);
        return;
      }

      const data = await res.json();
      if (data?.data?.lists) {
        setLists(data.data.lists);
      }
    } catch (error) {
      console.error("Error updating lists:", error);
      setLists(previousLists);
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
      .then((json) => {
        if (json?.data?.lists) {
          const nextLists = json.data.lists;
          setLists(nextLists);
          setSelectedTab((prev) => pickSelectedTab(nextLists, prev));
        }
      })
      .catch((error) => console.error("Error fetching lists:", error));
  }, [params.id, router]);

  const handleCheckedChange = (
    listId: number,
    itemId: number | undefined,
    checked: boolean,
  ) => {
    if (itemId === undefined) return;
    const previousLists = lists;
    const nextLists = lists.map((list) => {
      if (list.id !== listId) return list;
      return {
        ...list,
        items: (list.items ?? []).map((item) =>
          item.id === itemId ? { ...item, checked } : item,
        ),
      };
    });

    setLists(nextLists);
    void persistLists(nextLists, previousLists);
  };

  return (
    <>
      <Item className="mb-4 flex items-center justify-end">
        <Button variant="outline" size="lg" onClick={handleEdit}>
          編集
        </Button>
      </Item>
      {lists.length > 0 && (
        <Tabs
          value={selectedTab}
          onValueChange={setSelectedTab}
          className="flex flex-col gap-2"
        >
          <TabsList>
            {lists.map((list, listIndex) => (
              <TabsTrigger
                key={list.id}
                value={String(listIndex)}
                className="w-32"
              >
                {list.title}
              </TabsTrigger>
            ))}
          </TabsList>
          {lists.map((list, listIndex) => (
            <TabsContent key={list.id} value={String(listIndex)}>
              <CheckboxList
                listId={list.id}
                items={list.items}
                onCheckedChange={handleCheckedChange}
              />
            </TabsContent>
          ))}
        </Tabs>
      )}
    </>
  );
}
