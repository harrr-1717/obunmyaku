import { setSessionCookie } from "@/lib/bookmark-session";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const { passcode } = (await request.json()) as { passcode: string };

    const bookmark = await prisma.bookmark.findUnique({
      where: { id },
    });

    if (!bookmark) {
      return NextResponse.json(
        { ok: false, error: "しおりが見つかりません" },
        { status: 404 },
      );
    }

    if (bookmark.passcode !== passcode) {
      return NextResponse.json(
        { ok: false, error: "合言葉が正しくありません" },
        { status: 401 },
      );
    }

    const response = NextResponse.json({ ok: true });
    return setSessionCookie(response, id);
  } catch (error) {
    console.error("合言葉の確認中にエラーが発生しました", error);
    return NextResponse.json(
      { ok: false, error: "合言葉の確認中にエラーが発生しました" },
      { status: 500 },
    );
  }
}
