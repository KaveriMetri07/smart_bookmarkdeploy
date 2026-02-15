"use client";

import { useState } from "react";

export default function BookmarkForm({ onAdd }: any) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const handleAdd = () => {
    if (!title || !url) {
      alert("Please fill Title and URL");
      return;
    }

    onAdd(title, url);

    setTitle("");
    setUrl("");
  };

  const disabled = !title || !url;

  return (
    <div className="space-y-2">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="w-full border border-gray-300 bg-white p-3 rounded-xl
  focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="URL"
        className="w-full border border-gray-300 bg-white p-3 rounded-xl
  focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <button
  onClick={handleAdd}
  disabled={disabled}
  className={`w-full py-3 rounded-xl font-semibold text-white transition ${
    disabled
      ? "bg-gray-400 cursor-not-allowed"
      : "bg-blue-600 hover:bg-blue-700 shadow-md"
  }`}
>
  Add Bookmark
</button>

    </div>
  );
}
