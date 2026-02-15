"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import {
  getBookmarks,
  createBookmark,
  removeBookmark,
} from "@/services/bookmarkService";

export function useBookmarks(user: any) {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  const fetchBookmarks = async () => {
    const data = await getBookmarks();
    setBookmarks(data);
  };

  const addBookmark = async (title: string, url: string) => {
  if (!user) return;

  const temp = {
    id: crypto.randomUUID(),
    title,
    url,
  };

  setBookmarks((prev) => [temp, ...prev]); // optimistic UI

  const { error } = await createBookmark(title, url, user.id);

  if (error) {
    console.error("Insert failed:", error);
    // rollback UI
    setBookmarks((prev) => prev.filter((b) => b.id !== temp.id));
  }
};


  const deleteBookmark = async (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
    await removeBookmark(id);
  };

  useEffect(() => {
  if (!user) return;

  fetchBookmarks();

  const channel = supabase
    .channel("realtime-bookmarks")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "bookmarks",
      },
      () => {
        console.log("Realtime triggered"); 
        fetchBookmarks(); // refresh on change
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, [user]);


  return { bookmarks, addBookmark, deleteBookmark };
}
