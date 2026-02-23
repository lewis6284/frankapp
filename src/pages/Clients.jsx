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
  const [searchQuery, setSearchQuery] = useState("")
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
    if (searchQuery) {
      data = data.filter(c =>
        c.passport_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.full_name?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    setFiltered(data)
  }, [religionFilter, expFilter, clients, genderFilter, searchQuery])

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
        <input
          type="text"
          placeholder="🔍 Search by Passport or Name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border border-gray-300 rounded-full px-5 py-2.5 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-80 transition-all"
        />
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
            <div className="p-4">
              <h2 className="font-bold text-gray-900 text-lg mb-1 truncate group-hover:text-blue-600 transition-colors">
                {client.full_name}
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <span className="capitalize">{client.gender}</span>
                <span>•</span>
                <span className="capitalize">{client.religion}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-0.5 rounded-full ${client.has_exp ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-600"
                  }`}>
                  {client.has_exp ? "Experienced" : "New Entry"}
                </span>
                {client.passport_number && (
                  <span className="text-xs text-gray-400 font-mono">
                    #{client.passport_number}
                  </span>
                )}
              </div>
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


