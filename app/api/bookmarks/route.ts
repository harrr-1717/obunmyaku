import {
  buildListsCreate,
  buildSchedulesCreate,
} from "@/app/api/bookmarks/_helpers";
import { setSessionCookie } from "@/lib/bookmark-session";
import { prisma } from "@/lib/prisma";
import type { ListInput, ScheduleInput } from "@/lib/types/bookmark";
import { NextResponse } from "next/server";

type CreateBookmarkBody = {
  passcode: string;
  title: string;
  startDate: string;
  endDate: string;
  location: string;
  description?: string;
  schedules?: ScheduleInput[];
  lists?: ListInput[];
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateBookmarkBody;

    if (!body.startDate?.trim() || !body.endDate?.trim()) {
      return new NextResponse(
        JSON.stringify({ error: "開始日と終了日を入力してください" }),
        { status: 400 },
      );
    }

    const newBookmark = await prisma.bookmark.create({
      data: {
        passcode: body.passcode,
        title: body.title,
        startDate: new Date(body.startDate),
        endDate: new Date(body.endDate),
        location: body.location,
        description: body.description ?? null,
        schedules: { create: buildSchedulesCreate(body.schedules ?? []) },
        lists: { create: buildListsCreate(body.lists ?? []) },
      },
    });

    const response = new NextResponse(
      JSON.stringify({ id: newBookmark.id }),
      { status: 201 },
    );
    return setSessionCookie(response, newBookmark.id);
  } catch (error) {
    console.error("しおりの作成中にエラーが発生しました", error);
    return new NextResponse(
      JSON.stringify({ error: "しおりの作成中にエラーが発生しました" }),
      { status: 500 },
    );
  }
}
