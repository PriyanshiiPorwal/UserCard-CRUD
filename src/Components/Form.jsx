import { useEffect, useState } from "react";

const Form = ({ setUsersData, updateUserData, setUpdateUserData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    url: "",
  });

  useEffect(() => {
    if (!updateUserData) return;

    setFormData({
      name: updateUserData.name,
      email: updateUserData.email,
      url: updateUserData.url,
    });
  }, [updateUserData]);

  let handleChange = (e) => {
    let { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    if (updateUserData) {
      setUsersData((prev) =>
        prev.map((val, index) =>
          index === updateUserData.index ? formData : val
        )
      );
    } else {
      setUsersData((prev) => [...prev, formData]);
    }

    setFormData({
      name: "",
      email: "",
      url: "",
    });

    setUpdateUserData(null);
  };

  return (
    <div className="w-full bg-gradient-to-br from-pink-100 to-purple-100 p-6 rounded-2xl shadow-lg border border-pink-200">

      <h1 className="mb-2 text-2xl font-bold text-[#632B3B] text-center">
        User Registration
      </h1>

      <p className="text-center text-gray-500 mb-6 text-sm">
        Enter your details to create a new user
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex gap-4 flex-col"
      >
        <input
          value={formData.name}
          name="name"
          onChange={handleChange}
          className="border border-pink-300 rounded-lg p-3 bg-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          type="text"
          placeholder="Enter Name"
          required
        />

        <input
          value={formData.email}
          name="email"
          onChange={handleChange}
          className="border border-pink-300 rounded-lg p-3 bg-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          type="email"
          placeholder="Enter Email"
          required
        />

        <input
          value={formData.url}
          name="url"
          onChange={handleChange}
          className="border border-pink-300 rounded-lg p-3 bg-white outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          type="url"
          placeholder="Enter Image URL"
          required
        />

        <button
          type="submit"
          className="p-3 bg-gradient-to-r from-[#632B3B] to-purple-700 text-white rounded-lg cursor-pointer hover:opacity-90 transition font-semibold"
        >
          Create User
        </button>
      </form>

    </div>
  );
};

export default Form;