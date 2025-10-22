import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPaste } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const Pastes = () => {
  const pastes = useSelector((state) => state.paste?.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPaste(pasteId));
  };

  const handleCopy = (paste) => {
    navigator.clipboard.writeText(paste.content);
    toast.success("Content copied to clipboard!");
  };

  const handleShare = (paste) => {
    if (navigator.share) {
      navigator
        .share({
          title: paste.title,
          text: paste.content,
          url: window.location.href, // current page URL
        })
        .then(() => toast.success("Shared successfully!"))
        .catch((err) => toast.error("Failed to share"));
    } else {
      toast("Sharing not supported on this device");
    }
  };

  return (
    <div className="flex flex-col items-center mt-10 justify-center">
      <input
        className="p-2 bg-zinc-700 outline-none rounded-md min-w-84 mt-5"
        type="search"
        placeholder="Search pastes..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="mt-5 flex flex-col gap-4 text-white">
        {filteredData.length > 0 &&
          filteredData.map((paste) => (
            <ul
              key={paste._id}
              className="border border-zinc-700 p-4 rounded-md w-84"
            >
              <li>
                <h2>{paste.title}</h2>
              </li>
              <li>
                <p>{paste.content}</p>
              </li>
              <li>
                <div className="flex gap-2 mt-2 flex-row p-1">
                  {/* Edit */}
                  <Link
                    to={`/?pasteId=${paste._id}&isEdit=true`}
                    className="bg-blue-500 px-2 py-1 rounded-md"
                  >
                    Edit
                  </Link>

                  {/* View */}
                  <Link
                    to={`/pastes/${paste._id}`}
                    className="bg-blue-500 px-2 py-1 rounded-md"
                  >
                    View
                  </Link>

                  {/* Delete */}
                  <button
                    className="bg-red-500 px-2 py-1 rounded-md"
                    onClick={() => handleDelete(paste._id)}
                  >
                    Delete
                  </button>

                  {/* Copy */}
                  <button
                    className="bg-cyan-400 px-2 py-1 rounded-md"
                    onClick={() => handleCopy(paste)}
                  >
                    Copy
                  </button>

                  {/* Share (future implementation) */}
                  <button
                    className="bg-amber-300 px-2 py-1 rounded-md"
                    onClick={() => handleShare(paste)}
                  >
                    Share
                  </button>
                </div>
              </li>
              <li>
                <p className="text-sm text-zinc-400">{paste.createdAt}</p>
              </li>
            </ul>
          ))}
      </div>
    </div>
  );
};

export default Pastes;
