"use client";

import {
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  Sidebar as UISidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { useBookmarkTitle } from "@/components/common/BookmarkTitleContext";
import { useParams, useRouter } from "next/navigation";

export const Sidebar = () => {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const { title } = useBookmarkTitle();

  const backToTop = () => {
    router.push("/");
  };

  return (
    <UISidebar collapsible="none" className="w-64 bg-gray-100 p-6">
      <SidebarContent>
        <p className="text-xl font-bold text-center mb-10">{title}</p>
        <SidebarMenu className="gap-2">
          <Button
            onClick={() => router.push(`/bookmark/${params.id}/information`)}
          >
            概要
          </Button>
          <Button
            onClick={() => router.push(`/bookmark/${params.id}/schedule`)}
          >
            スケジュール
          </Button>
          <Button onClick={() => router.push(`/bookmark/${params.id}/list`)}>
            リスト
          </Button>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button variant="outline" onClick={backToTop}>
          サイトトップへ戻る
        </Button>
      </SidebarFooter>
    </UISidebar>
  );
};
