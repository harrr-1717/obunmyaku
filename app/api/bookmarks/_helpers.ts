import {
  combineDateAndTime,
  formatDateForInput,
  formatTimeForInput,
} from "@/lib/datetime";
import type {
  Bookmark,
  List,
  ListInput,
  Schedule,
  ScheduleInput,
} from "@/lib/types/bookmark";

export function buildSchedulesCreate(schedules: ScheduleInput[]) {
  return schedules
    .filter((schedule) => schedule.date.trim() !== "")
    .map((schedule) => ({
      date: new Date(schedule.date),
      items: {
        create: schedule.items
          .filter(
            (item) => item.startTime.trim() !== "" && item.title.trim() !== "",
          )
          .map((item) => ({
            icon: item.icon,
            startTime: combineDateAndTime(schedule.date, item.startTime),
            endTime: item.endTime?.trim()
              ? combineDateAndTime(schedule.date, item.endTime)
              : null,
            title: item.title,
          })),
      },
    }))
    .filter((schedule) => schedule.items.create.length > 0);
}

export function buildListsCreate(lists: ListInput[]) {
  return lists
    .filter((list) => list.title.trim() !== "")
    .map((list) => ({
      title: list.title,
      items: {
        create: (list.items ?? []).map((item) => ({
          value: item.value ?? "",
          checked: item.checked ?? false,
        })),
      },
    }));
}

type ScheduleItemFromDb = {
  id: number;
  icon: string;
  startTime: Date;
  endTime: Date | null;
  title: string;
};

type ScheduleFromDb = {
  id: number;
  date: Date;
  items: ScheduleItemFromDb[];
};

type ListItemFromDb = {
  id: number;
  value: string;
  checked: boolean;
};

type ListFromDb = {
  id: number;
  title: string;
  items: ListItemFromDb[];
};

type BookmarkFromDb = {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  location: string;
  description: string | null;
  schedules: ScheduleFromDb[];
  lists: ListFromDb[];
};

function formatSchedules(schedules: ScheduleFromDb[]): Schedule[] {
  return schedules.map((schedule) => ({
    id: schedule.id,
    date: formatDateForInput(schedule.date),
    items: schedule.items.map((item) => ({
      id: item.id,
      icon: item.icon,
      startTime: formatTimeForInput(item.startTime),
      endTime: item.endTime ? formatTimeForInput(item.endTime) : "",
      title: item.title,
    })),
  }));
}

function formatLists(lists: ListFromDb[]): List[] {
  return lists.map((list) => ({
    id: list.id,
    title: list.title,
    items: list.items.map((item) => ({
      id: item.id,
      value: item.value,
      checked: item.checked,
    })),
  }));
}

export function formatBookmarkResponse(
  bookmark: BookmarkFromDb,
): Omit<Bookmark, "passcode"> {
  return {
    id: bookmark.id,
    title: bookmark.title,
    startDate: formatDateForInput(bookmark.startDate),
    endDate: formatDateForInput(bookmark.endDate),
    location: bookmark.location,
    description: bookmark.description ?? "",
    schedules: formatSchedules(bookmark.schedules),
    lists: formatLists(bookmark.lists),
  };
}

export const bookmarkInclude = {
  schedules: {
    include: { items: true },
    orderBy: { date: "asc" as const },
  },
  lists: {
    include: { items: true },
    orderBy: { id: "asc" as const },
  },
};
