import { useState } from "react";
import { useGlobal } from "../GlobalContext";
import api from "../axios";
import Users from "../components/TableData";

const AddStaff = () => {
  const { formData, setFormData } = useGlobal();
  const [msg, setMsg] = useState("");
  const [sapor, setSapor] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    api
      .post("users/", formData)
      .then((resp) => {
        setMsg("Created successfully");
        setFormData({
          role: "",
          full_name: "",
          telephone: "",   // ✅ fixed
          email: "",
          password: "",
        });

        setTimeout(() => setMsg(""), 3000);
      })
      .catch((err) => {
        console.log(err.response?.data || err.message);
        setSapor("User not created, try again");
        setTimeout(() => setSapor(""), 3000);
      });
  };

  return (
    <>
    <div className="flex items-center justify-center min-h-screen md:bg-gray-50 p-4">
      <div className="w-full md:max-w-2xl border border-xs bg-white md:shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Create a Staff User
        </h2>

        {msg && <p className="text-green-600 text-sm mb-4">{msg}</p>}
        {sapor && <p className="text-red-600 text-sm mb-4">{sapor}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full p-2 border border-gray-200 text-gray-800 focus:outline-none focus:ring-0 hover:border-sky-500"
                placeholder="John Doe"
              />
            </div>

            {/* Telephone */}
            <div>
              <label className="block text-gray-700 mb-1">Telephone</label>
              <input
                type="tel"
                name="telephone"   // ✅ fixed
                value={formData.telephone}
                onChange={handleChange}
                className="w-full p-2 border border-gray-200 text-gray-800 focus:outline-none focus:ring-0 hover:border-sky-500"
                placeholder="+257 79 123 456"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border border-gray-200 text-gray-800 focus:outline-none focus:ring-0 hover:border-sky-500"
                placeholder="example@mail.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-2 border border-gray-200 text-gray-800 focus:outline-none focus:ring-0 hover:border-sky-500"
                placeholder="********"
                required
              />
            </div>

            {/* Role Select */}
            <div>
              <label className="block text-gray-700 mb-1">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full p-2 border border-gray-200 text-gray-800 focus:outline-none focus:ring-0 hover:border-sky-500"
              >
                <option value="">--Select a role--</option>
                <option value="it_manager">IT Manager</option>
                <option value="director">Director</option>
                <option value="customer">Customer</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold p-2 hover:bg-blue-700 transition"
          >
            Add Staff
          </button>
        </form>
      </div>
    </div>
    <Users/>
    </>
  );
};

export default AddStaff;
