
"use client";

import { Trash2 } from "lucide-react";

const DeleteEventButton = ({ eventId }) => {
  return (
    <button
      onClick={() => console.log("Delete:", event._id)}
      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
    >
      <Trash2 size={16} />
      Delete
    </button>
  );
};

export default DeleteEventButton;
