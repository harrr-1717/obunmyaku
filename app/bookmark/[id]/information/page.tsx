"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Item } from "@/components/ui/item";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { type PublicBookmark } from "@/lib/types/bookmark";
import { Check, Copy } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function InformationPage() {
  const [data, setData] = useState<PublicBookmark | null>(null);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const params = useParams<{ id: string }>();

  const handleEdit = () => {
    router.push(`/bookmark/${params.id}/information/edit`);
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
        if (json?.data) setData(json.data);
      })
      .catch((error) => console.error("Error fetching bookmark:", error));
  }, [params.id, router]);

  const shareLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/join?id=${params.id}`
      : "";

  const dispDateValue = (value?: string) => {
    if (!value) return "yyyy/mm/dd";
    const date = new Date(value);
    return date.toLocaleDateString();
  };

  const handleCopyShareLink = async () => {
    if (!shareLink || typeof navigator === "undefined") return;

    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Error copying share link:", error);
    }
  };

  return (
    <>
      <Item className="mb-4 flex items-center justify-between">
        <h1 className="text-4xl font-extrabold">
          {data?.title ?? "旅のしおり"}
        </h1>
        <Button variant="outline" size="lg" onClick={handleEdit}>
          編集
        </Button>
      </Item>
      <Card className="p-6">
        <Field>
          <FieldLabel>旅行日程</FieldLabel>
          <Input
            className="ml-4"
            value={`${dispDateValue(data?.startDate)} - ${dispDateValue(data?.endDate)}`}
            readOnly
          />
        </Field>
        <Field>
          <FieldLabel>場所</FieldLabel>
          <Input className="ml-4" value={data?.location || ""} readOnly />
        </Field>
        <Field>
          <FieldLabel>memo</FieldLabel>
          <Textarea
            className="ml-4 resize-none"
            value={data?.description || ""}
            readOnly
          />
        </Field>
        <Field>
          <FieldLabel>共有リンク</FieldLabel>
          <div className="ml-4 flex flex-1 items-center gap-2">
            <Input value={shareLink} readOnly />
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    onClick={handleCopyShareLink}
                    aria-label="共有リンクをコピー"
                  >
                    {copied ? <Check /> : <Copy />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent sideOffset={6}>
                  {copied ? "コピーしました" : "リンクをコピー"}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </Field>
      </Card>
    </>
  );
}
