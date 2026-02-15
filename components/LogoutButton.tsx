"use client";

import { supabase } from "@/lib/supabaseClient";

export default function LogoutButton() {
  const logout = async () => {
    await supabase.auth.signOut();
    location.href = "/login";
  };

  return (
    <button
      onClick={logout}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Logout
    </button>
  );
}
