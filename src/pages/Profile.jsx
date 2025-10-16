import { useState } from "react";
import { useGlobal } from "../GlobalContext";
import api from "../axios";

const Profile = () => {
  const { currUser } = useGlobal();
  const [msg, setMsg] = useState("");
  const [sapor, setSapor] = useState("");
  const [ password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();

    api
      .patch(`users/${currUser.id}/`, { password })
      .then((resp) => {
        setMsg("Updated successfully");
        setPassword("");
        setTimeout(() => setMsg(""), 3000);
      })
      .catch((err) => {
        console.log(err.response || err);
        setSapor("Update failed, try again");
        setTimeout(() => setSapor(""), 3000);
      });
  };


  return (
    <div className="flex items-center justify-center min-h-screen md:bg-gray-50 p-4">
      <div className="w-full md:max-w-2xl border border-xs bg-white md:shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Manage your profile
        </h2>

        {msg && <p className="text-green-600 text-sm mb-4">{msg}</p>}
        {sapor && <p className="text-red-600 text-sm mb-4">{sapor}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <p className="block text-gray-700 mb-1">Full Name: <span className="font-semibold">{currUser?.full_name}</span></p>
              <p className="block text-gray-700 mb-1">Phone Number: <span className="font-semibold">{currUser?.telephone}</span></p>
              <p className="block text-gray-700 mb-1">Email: <span className="font-semibold">{currUser?.email}</span></p>

              <div>
                    <label className="block text-gray-700 mb-1">New password</label>
                    <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value) }
                    className="w-full p-2 border border-gray-200 text-gray-800 focus:outline-none focus:ring-0 hover:border-sky-500"
                    placeholder="*******"
                    />
              </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold p-2 hover:bg-blue-700 transition"
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
