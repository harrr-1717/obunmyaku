"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldContent, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

type JoinFormProps = {
  bookmarkId: string;
};

export function JoinForm({ bookmarkId }: JoinFormProps) {
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!passcode) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`/api/bookmarks/${bookmarkId}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });

      const data = await response.json();

      if (data.ok) {
        router.push(`/bookmark/${bookmarkId}/information`);
        return;
      }

      setError(data.error ?? "合言葉が正しくありません");
    } catch {
      setError("合言葉の確認中にエラーが発生しました");
    } finally {
      setIsSubmitting(false);
    }
  };

  const backToTop = () => {
    router.push("/");
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-8">
      <h2 className="text-3xl">しおりに参加</h2>
      <Field>
        <FieldLabel>
          合言葉<span className="text-destructive">*</span>
        </FieldLabel>
        <FieldContent>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <Input
                aria-invalid={!!error}
                required
                placeholder="合言葉を入力"
                size={50}
                type="text"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
              />
              <Button
                variant="default"
                disabled={!passcode || isSubmitting}
                onClick={handleSubmit}
              >
                完了
              </Button>
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
        </FieldContent>
      </Field>
      <Button variant="outline" onClick={backToTop}>
        サイトトップへ戻る
      </Button>
    </div>
  );
}
