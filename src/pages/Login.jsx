import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useGlobal } from "../GlobalContext"
import { useAuth } from "../AuthContext"

const Login = () => {
  const { formData, setFormData, err, setErr} = useGlobal()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [sapor, setSapor] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const success = await login(formData)
    if (success) {
        navigate("/")
    } else {
        setSapor( err ? err :"Error when login, try again");
        setTimeout(() => setSapor(""), 3000);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md mx-4 bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Login portal
        </h2>
        {sapor && <p className="text-red-600 text-sm mb-4">{sapor}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">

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
              required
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold p-2 hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        {/* Toggle */}
        <p className="mt-4 text-center text-gray-600">
          Welcome to Frankly Jobs Limited Company !
        </p>
      </div>
    </div>
  )
}

export default Login
