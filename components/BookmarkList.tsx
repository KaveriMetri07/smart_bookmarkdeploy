"use client";

export default function BookmarkList({ bookmarks, onDelete }: any) {
  return (
    <ul className="space-y-2 mt-4">
      {bookmarks.map((b: any) => (
        <li key={b.id} className="
    bg-white
    border border-gray-200
    rounded-xl
    p-4
    flex justify-between items-center
    shadow-sm
    hover:shadow-md
    transition
  "
        >
          <a href={b.url} target="_blank" className="text-blue-600 font-medium hover:underline">
            {b.title}
          </a>

          <button
            onClick={() => onDelete(b.id)}
            className="text-red-500 font-medium hover:text-red-700 transition"


          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
