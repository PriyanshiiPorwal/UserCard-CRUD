import React from "react";

const UserCard = ({ user, handleDelete, index, handleUpdate }) => {
  return (
    <div className="w-64 bg-white border border-[#E8D5DA] p-4 rounded-xl shadow-md hover:shadow-lg transition">

      <img
        className="w-full h-48 object-cover rounded-lg"
        src={user.url}
        alt={user.name}
      />

      <h1 className="text-xl font-bold text-[#632B3B] mt-4">
        {user.name}
      </h1>

      <h1 className="text-gray-500 text-sm mt-1 break-words">
        {user.email}
      </h1>

      <div className="w-full mt-5 flex justify-between">

        <button
          onClick={() => handleUpdate(index)}
          className="px-4 py-2 bg-[#632B3B] text-white rounded-lg cursor-pointer hover:bg-[#4A1F2D]"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(index)}
          className="px-4 py-2 bg-[#F5E3E8] text-[#A52A45] rounded-lg cursor-pointer hover:bg-[#EBCBD5]"
        >
          Delete
        </button>

      </div>
    </div>
  );
};

export default UserCard;