import { useState } from "react";
import Form from "./Components/Form";
import UserCard from "./Components/UserCard";

const App = () => {
  const [usersData, setUsersData] = useState([]);
  const [updateUserData, setUpdateUserData] = useState(null);

  let handleDelete = (index) => {
    let arr = usersData.filter((val, ind) => {
      return ind !== index;
    });

    setUsersData(arr);
  };

  let handleUpdate = (ind) => {
    let dataForUpdate = {
      ...usersData[ind],
      index: ind,
    };

    setUpdateUserData(dataForUpdate);
  };

  return (
    <div className="min-h-screen bg-[#F8F1F3] p-6">

      <h1 className="text-3xl font-bold text-[#632B3B] text-center mb-2">
        User Management
      </h1>

      <p className="text-gray-500 text-center mb-8">
        Manage your users in one place
      </p>

      
      <div className="w-full max-w-md mx-auto mb-12">
        <Form
          setUsersData={setUsersData}
          updateUserData={updateUserData}
          setUpdateUserData={setUpdateUserData}
        />
      </div>

      
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#632B3B]">
            Users List
          </h2>

          <span className="bg-[#632B3B] text-white px-4 py-2 rounded-lg">
            Total: {usersData.length}
          </span>
        </div>

        
        <div className="flex flex-wrap justify-start gap-6">

          {usersData.map((val, index) => (
            <UserCard
              key={index}
              user={val}
              index={index}
              handleDelete={handleDelete}
              handleUpdate={handleUpdate}
            />
          ))}

        </div>

      </div>
    </div>
  );
};

export default App;