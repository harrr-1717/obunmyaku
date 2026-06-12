import { Sidebar } from "@/components/common/Sidebar";
import { BookmarkTitleProvider } from "@/components/common/BookmarkTitleContext";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function SidebarLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <BookmarkTitleProvider>
      <SidebarProvider className="h-full min-h-0">
        <Sidebar />
        <SidebarInset className="p-6 overflow-y-auto">{children}</SidebarInset>
      </SidebarProvider>
    </BookmarkTitleProvider>
  );
}
