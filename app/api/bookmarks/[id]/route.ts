import {
  bookmarkInclude,
  buildListsCreate,
  buildSchedulesCreate,
  formatBookmarkResponse,
} from "@/app/api/bookmarks/_helpers";
import { isAuthenticated } from "@/lib/bookmark-session";
import { prisma } from "@/lib/prisma";
import type { ListInput, ScheduleInput } from "@/lib/types/bookmark";
import { NextResponse } from "next/server";

type Tx = Parameters<Parameters<typeof prisma.$transaction>[0]>[0];

type BookmarkUpdateBody = {
  title?: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
  schedules?: ScheduleInput[];
  lists?: ListInput[];
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!isAuthenticated(request, id)) {
    return new NextResponse(
      JSON.stringify({ error: "認証が必要です" }),
      { status: 401 },
    );
  }

  try {
    const bookmark = await prisma.bookmark.findUnique({
      where: { id },
      include: bookmarkInclude,
    });

    if (!bookmark) {
      return new NextResponse(
        JSON.stringify({ error: "しおりが見つかりません" }),
        { status: 404 },
      );
    }

    const data = formatBookmarkResponse(bookmark);

    return new NextResponse(JSON.stringify({ data }), { status: 200 });
  } catch (error) {
    console.error("しおりの取得中にエラーが発生しました", error);

    return new NextResponse(
      JSON.stringify({ error: "しおりの取得中にエラーが発生しました" }),
      { status: 500 },
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!isAuthenticated(request, id)) {
    return new NextResponse(
      JSON.stringify({ error: "認証が必要です" }),
      { status: 401 },
    );
  }

  try {
    const body = (await request.json()) as BookmarkUpdateBody;

    await prisma.$transaction(async (tx: Tx) => {
      if ("schedules" in body) {
        await tx.schedule.deleteMany({ where: { bookmarkId: id } });
      }
      if ("lists" in body) {
        await tx.list.deleteMany({ where: { bookmarkId: id } });
      }

      const updateData: Record<string, unknown> = {};

      if (body.title !== undefined) updateData.title = body.title;
      if (body.startDate !== undefined) {
        updateData.startDate = new Date(body.startDate);
      }
      if (body.endDate !== undefined) {
        updateData.endDate = new Date(body.endDate);
      }
      if (body.location !== undefined) updateData.location = body.location;
      if (body.description !== undefined) {
        updateData.description = body.description ?? null;
      }
      if ("schedules" in body) {
        updateData.schedules = {
          create: buildSchedulesCreate(body.schedules ?? []),
        };
      }
      if ("lists" in body) {
        updateData.lists = { create: buildListsCreate(body.lists ?? []) };
      }

      if (Object.keys(updateData).length > 0) {
        await tx.bookmark.update({ where: { id }, data: updateData });
      }
    });

    const updated = await prisma.bookmark.findUnique({
      where: { id },
      include: bookmarkInclude,
    });

    if (!updated) {
      return new NextResponse(
        JSON.stringify({ error: "しおりが見つかりません" }),
        { status: 404 },
      );
    }

    const data = formatBookmarkResponse(updated);

    return new NextResponse(JSON.stringify({ data }), { status: 200 });
  } catch (error) {
    console.error("しおりの更新中にエラーが発生しました", error);

    return new NextResponse(
      JSON.stringify({ error: "しおりの更新中にエラーが発生しました" }),
      { status: 500 },
    );
  }
}
