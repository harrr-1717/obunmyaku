"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { extractBookmarkId } from "@/lib/extract-bookmark-id";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    const id = extractBookmarkId(url);
    if (!id) {
      setError("しおりのURLまたはIDを正しく入力してください");
      return;
    }
    setError("");
    router.push(`/join?id=${id}`);
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-8">
      <Button onClick={() => router.push("/create")}>しおりを作成する</Button>
      <Field>
        <FieldLabel>しおりに参加する</FieldLabel>
        <FieldContent>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <Input
                placeholder="しおりのURLを入力"
                size={50}
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <Button
                variant="default"
                type="submit"
                disabled={!url}
                onClick={handleSubmit}
              >
                完了
              </Button>
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        </FieldContent>
      </Field>
    </div>
  );
}
