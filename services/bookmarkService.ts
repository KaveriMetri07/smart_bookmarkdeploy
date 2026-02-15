import { supabase } from "@/lib/supabaseClient";

export async function getBookmarks() {
  const { data } = await supabase
    .from("bookmarks")
    .select("*")
    .order("created_at", { ascending: false });

  return data || [];
}

export async function createBookmark(
  title: string,
  url: string,
  userId: string
) {
  return supabase.from("bookmarks").insert({
    title,
    url,
    user_id: userId,
  });
}


export async function removeBookmark(id: string) {
  return supabase.from("bookmarks").delete().eq("id", id);
}

