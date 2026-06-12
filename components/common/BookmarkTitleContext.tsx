"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useParams } from "next/navigation";

type BookmarkTitleContextValue = {
  title: string;
  setTitle: (nextTitle: string) => void;
};

const BookmarkTitleContext = createContext<BookmarkTitleContextValue | null>(
  null,
);

export function BookmarkTitleProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const params = useParams<{ id: string }>();
  const bookmarkId = params?.id;
  const [title, setTitleState] = useState("しおり");

  const setTitle = useCallback((nextTitle: string) => {
    setTitleState(nextTitle || "しおり");
  }, []);

  useEffect(() => {
    if (!bookmarkId) {
      return;
    }

    let isMounted = true;

    fetch(`/api/bookmarks/${bookmarkId}`)
      .then((response) => response.json())
      .then((data) => {
        if (!isMounted) return;
        setTitleState(data?.data?.title || "しおり");
      })
      .catch((error) => {
        console.error("Error fetching bookmark title:", error);
      });

    return () => {
      isMounted = false;
    };
  }, [bookmarkId]);

  const value = useMemo(() => ({ title, setTitle }), [title, setTitle]);

  return (
    <BookmarkTitleContext.Provider value={value}>
      {children}
    </BookmarkTitleContext.Provider>
  );
}

export function useBookmarkTitle() {
  const context = useContext(BookmarkTitleContext);
  if (!context) {
    throw new Error(
      "useBookmarkTitle must be used within BookmarkTitleProvider",
    );
  }

  return context;
}
