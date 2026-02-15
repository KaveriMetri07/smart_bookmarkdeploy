"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useBookmarks } from "@/hooks/useBookmarks";
import BookmarkForm from "@/components/BookmarkForm";
import BookmarkList from "@/components/BookmarkList";

export default function Home() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) location.href = "/login";
      else setUser(data.user);
    });
  }, []);

  const { bookmarks, addBookmark, deleteBookmark } = useBookmarks(user);

  if (!user) return null;

 return (
  <main
    className="
      min-h-screen
      bg-gradient-to-br
      from-blue-700
      via-white
      to-indigo-600
      flex
      items-center
      justify-center
      p-6
    "
  >
    
    <div className="relative w-full max-w-xl">

      
      <div
        className="
          absolute -inset-1
          bg-gradient-to-r
          from-blue-300
          to-indigo-300
          rounded-3xl
          blur-xl
          opacity-40
        "
      ></div>

      
      <div className="relative bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Smart Bookmark App
        </h1>

        <p className="text-center text-gray-500 text-sm">
          Save and manage your personal bookmarks securely
        </p>

        <BookmarkForm onAdd={addBookmark} />
        <BookmarkList bookmarks={bookmarks} onDelete={deleteBookmark} />
      </div>

    </div>
  </main>
);



}
