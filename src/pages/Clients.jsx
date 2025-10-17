import { useEffect, useState } from "react"
import api from "../axios"
import { PosterImage } from "../components/PosterImage"
import { useGlobal } from "../GlobalContext"

const Clients = () => {
  const [clients, setClients] = useState([])
  const [filtered, setFiltered] = useState([])
  const [religionFilter, setReligionFilter] = useState("")
  const [genderFilter, setGenderFilter] = useState("")
  const [expFilter, setExpFilter] = useState("")
  const { currUser } = useGlobal()

  // Fetch data
  useEffect(() => {
    api
      .get("post/")
      .then((res) => {
        setClients(res.data)
        setFiltered(res.data)
      })
      .catch((err) => {
        console.error("Failed to fetch clients:", err.response?.data || err.message)
      })
  }, [])

  // Apply filters
  useEffect(() => {
    let data = [...clients]

    if (religionFilter) {
      data = data.filter((c) => c.religion === religionFilter)
    }
    if (expFilter) {
      data = data.filter((c) =>
        expFilter == "yes" ? c.has_exp === true : c.has_exp === false
      )
    }
    if (genderFilter) {
      data = data.filter(c => c.gender === genderFilter)
    }
    setFiltered(data)
  }, [religionFilter, expFilter, clients, genderFilter])

  // Apply role-based visibility filter
const visibleClients = filtered.filter((client) => {
  if (currUser?.role === "director") return true
  return !client.is_taken
})

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Client videos</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <select
          value={religionFilter}
          onChange={(e) => setReligionFilter(e.target.value)}
          className="border border-gray-300 rounded-sm px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Religions</option>
          <option value="muslim">Muslim</option>
          <option value="christian">Christian</option>
        </select>

        <select
          value={expFilter}
          onChange={(e) => setExpFilter(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Experience</option>
          <option value="yes">Has Experience</option>
          <option value="no">No Experience</option>
        </select>

        <select
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Gender</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
        </select>
      </div>

      {/* Cards grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {visibleClients.map((client, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg border cursor-pointer transition duration-200 overflow-hidden"
          >
            <PosterImage poster={client.photo} to={`/client/${client.id}`} />

            {/* Content */}
            <div className="p-3">
              <h2 className="font-semibold text-base mb-1 truncate">
                {client.full_name}
              </h2>
              <p className="text-sm text-gray-600 truncate">
                {client.gender} • {client.religion}
              </p>
              <p className="text-xs text-gray-500">
                {client.has_exp ? "Has Experience" : "No Experience"}
              </p>
            </div>
          </div>
        ))}

        {visibleClients.length === 0 && (
          <p className="col-span-full text-center py-2 text-gray-500">
            No clients found.
          </p>
        )}
      </div>
    </div>
  )
}

export default Clients


