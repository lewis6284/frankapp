import { useState, useEffect } from "react";
import api from "../axios";

const ClientForm = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    gender: "female",
    religion: "muslim",
    cv: null,
    passport_copy: null,
    passport_number: "",
    birth: '',
    photo: null,
    video: null,
    has_exp: false,
  });

  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });

    try {
      console.log(formData)
      await api.post("post/", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      setMsg("Client registered successfully!");
      setError("");
      setFormData({
        full_name: "",
        gender: "female",
        religion: "muslim",
        passport_copy: null,
        passport_number: "",
        cv: null,
        birth: '',
        photo: null,
        video: null,
        has_exp: false,
      });
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Failed to register client. Please try again."
      );
      setMsg("");
    }
  };

  // auto-clear messages
  useEffect(() => {
    if (msg || error) {
      const timer = setTimeout(() => {
        setMsg("");
        setError("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [msg, error]);

  return (
    <div className="flex items-center mt-24 justify-center min-h-screen md:bg-secondary p-4">
      <div className="w-full md:max-w-2xl border border-gray-200 bg-background md:shadow-md p-8">
        <h2 className="text-2xl font-bold text-onBackground mb-6 text-center">
          Register Client
        </h2>

        {msg && <p className="text-green-600 mb-4">{msg}</p>}
        {error && <p className="text-red-600 mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-onSecondary mb-1">Full Name</label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Jane Doe"
                required
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-onSecondary mb-1">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </div>

            {/* birth date */}
            <div>
              <label className="block text-onSecondary mb-1">Birth date</label>
              <input
                type="date"
                name="birth"
                value={formData.birth}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            {/* Religion */}
            <div>
              <label className="block text-onSecondary mb-1">Religion</label>
              <select
                name="religion"
                value={formData.religion}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              >
                <option value="muslim">Muslim</option>
                <option value="christian">Christian</option>
              </select>
            </div>

            {/* Passport Number */}
            <div>
              <label className="block text-onSecondary mb-1">Passport Number</label>
              <input
                type="text"
                name="passport_number"
                value={formData.passport_number}
                onChange={handleChange}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Experience */}
            <div className="flex items-center gap-2 mt-6">
              <input
                type="checkbox"
                name="has_exp"
                checked={formData.has_exp}
                onChange={handleChange}
                className="h-4 w-4 text-primary focus:ring-0"
              />
              <label className="text-onSecondary">Has experience</label>
            </div>

            {/* File Uploads */}

            <div>
              <label className="block text-onSecondary mb-1">Photo</label>
              <input
                type="file"
                name="photo"
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>


            <div>
              <label className="block text-onSecondary mb-1">
                Passport Copy
              </label>
              <input
                type="file"
                name="passport_copy"
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                accept=".pdf,.jpg,.jpeg,.png"
              />
            </div>
            <div>
              <label className="block text-onSecondary mb-1">CV</label>
              <input
                type="file"
                name="cv"
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-onSecondary mb-1">Video</label>
              <input
                type="file"
                name="video"
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center mt-8">
            <button
              type="submit"
              className="w-full md:w-64 bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all shadow-lg text-lg"
            >
              Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientForm;
