"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Item } from "@/components/ui/item";
import { type Schedule } from "@/lib/types/bookmark";
import {
  Bus,
  Car,
  Circle,
  Plane,
  Ship,
  Train,
  type LucideIcon,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const transportIcons: Record<string, LucideIcon> = {
  train: Train,
  bus: Bus,
  car: Car,
  plane: Plane,
  ship: Ship,
  other: Circle,
};

export default function SchedulePage() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const handleEdit = () => {
    router.push(`/bookmark/${params.id}/schedule/edit`);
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
        if (json?.data?.schedules) {
          setSchedules(json.data.schedules);
        }
      })
      .catch((error) => console.error("Error fetching schedules:", error));
  }, [params.id, router]);

  const dispDayValue = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <>
      <Item className="mb-4 flex justify-end">
        <Button variant="outline" size="lg" onClick={handleEdit}>
          編集
        </Button>
      </Item>
      <div className="grid gap-8">
        {schedules.map((schedule) => (
          <div key={schedule.id}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold pb-1">
                  {dispDayValue(schedule.date)}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                {schedule.items.map((item) => {
                  const Icon = transportIcons[item.icon];

                  return (
                    <Item
                      key={item.id}
                      className="flex-nowrap gap-4 bg-gray-100 p-4"
                    >
                      <div className="w-10 text-center">
                        {Icon ? (
                          <Icon className="mx-auto size-5" aria-hidden="true" />
                        ) : null}
                      </div>
                      <p className="w-16 text-gray-500">
                        {item.startTime}
                        <br />
                        {item.endTime && `- ${item.endTime}`}
                      </p>
                      <div className="flex-1 min-w-0 break-all">
                        <p className="text-lg">{item.title}</p>
                      </div>
                    </Item>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </>
  );
}
