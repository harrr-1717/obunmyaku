import { JoinForm } from "@/app/join/JoinForm";
import { redirect } from "next/navigation";

type JoinPageProps = {
  searchParams: Promise<{ id?: string }>;
};

export default async function JoinPage({ searchParams }: JoinPageProps) {
  const { id } = await searchParams;

  if (!id) {
    redirect("/");
  }

  return <JoinForm bookmarkId={id} />;
}
