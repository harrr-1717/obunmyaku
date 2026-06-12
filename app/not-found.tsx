"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();
  const backToTop = () => {
    router.push("/");
  };

  return (
    <>
      <div className="text-3xl text-red-500 font-bold">
        ページが見つかりません。
      </div>
      <Button variant="outline" onClick={backToTop}>
        サイトトップへ戻る
      </Button>
    </>
  );
}
