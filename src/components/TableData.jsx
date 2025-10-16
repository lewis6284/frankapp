import { useEffect, useState } from "react"
import api from "../axios"

const Users = () => {
  const [users, setUsers] = useState([])

  // Fetch data
  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      const res = await api.get("users/")
      setUsers(res.data)
    } catch (err) {
      console.error("Failed to fetch users:", err)
    }
    }

  const updateUserActive = async (userId, isActive) => {
    api.patch(`users/${userId}/`, { is_active: isActive})
      .then(resp => {
        fetchClients()
        return resp.data
      })
      .catch(err => console.error(err.response || err))
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Staff</h1>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded shadow">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-2 px-4 border">Full Name</th>
              <th className="py-2 px-4 border">Phone</th>
              <th className="py-2 px-4 border">Email</th>
              <th className="py-2 px-4 border">Role</th>
              <th className="py-2 px-4 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border">{user.full_name}</td>
                <td className="py-2 px-4 border">{user.telephone}</td>
                <td className="py-2 px-4 border">{user.email}</td>
                <td className="py-2 px-4 border">{user.role}</td>
                <td className="py-2 px-4 border"><span
                 className={`px-4 py-2 rounded  ${ user.is_active ? 'text-green-500' : 'text-red-500'}`}
                 onClick={() => updateUserActive(user.id, !user.is_active)}>{user.is_active ? 'Active' : 'Inactive'}</span></td>
              </tr>
            ))}
            {users?.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No clients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Users
