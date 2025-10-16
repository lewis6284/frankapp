import { useEffect, useState } from "react";
import api from "../axios";
import { PosterImage } from "../components/PosterImage";
import { useGlobal } from "../GlobalContext";
import { ChosenList } from "../components/ChosenList";
import { BiGridHorizontal } from "react-icons/bi";
import { PiListPlus } from "react-icons/pi";
import { FiUpload, FiArchive } from "react-icons/fi"; // ✅ Ajout FiArchive
import ArchiveManager from "../components/ArchiveManager";

const ChosenPosts = () => {
  const [clients, setClients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [genderFilter, setGenderFilter] = useState("");
  const [religionFilter, setReligionFilter] = useState("");
  const [expFilter, setExpFilter] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const { currUser } = useGlobal();
  const [viewMode, setViewMode] = useState("list"); // "list" | "chosen" | "archives"

  // Fetch data
  useEffect(() => {
    if (!currUser) return;

    api
      .get("taken-posts/")
      .then((res) => {
        const relatedPosts =
          currUser.role === "director"
            ? res.data
            : res.data?.filter((post) => post.client === currUser.id);

        setClients(relatedPosts || []);
        setFiltered(relatedPosts || []);
      })
      .catch((err) => {
        console.error("Failed to fetch clients:", err.response?.data || err.message);
      });
  }, [currUser]);

  // Apply filters
  useEffect(() => {
    let data = [...clients];
    if (religionFilter) data = data.filter((c) => c.religion === religionFilter);
    if (expFilter) {
      data = data.filter((c) =>
        expFilter === "yes"
          ? c.has_exp === true || c.has_exp === "True"
          : c.has_exp === false || c.has_exp === "False"
      );
    }
    if (genderFilter) data = data.filter((c) => c.gender === genderFilter);
    if (startDate) data = data.filter((c) => new Date(c.taken_at) >= new Date(startDate));
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      data = data.filter((c) => new Date(c.taken_at) <= end);
    }
    setFiltered(data);
  }, [religionFilter, expFilter, clients, genderFilter, startDate, endDate]);

  const visibleClients = filtered.filter((client) => {
    if (!currUser) return false;
    if (currUser.role === "director") return true;
    return !client.is_taken;
  });

  return (
    <div className="p-6 mt-24">
      <div className="flex justify-between items-center">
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

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Toggle buttons */}
        <div className="flex gap-4">
          <button onClick={() => setViewMode("list")}>
            <BiGridHorizontal
              className={`h-7 w-7 ${viewMode === "list" ? "text-blue-600" : "text-gray-500"}`}
            />
          </button>
          <button onClick={() => setViewMode("chosen")}>
            <PiListPlus
              className={`h-7 w-7 ${viewMode === "chosen" ? "text-blue-600" : "text-gray-500"}`}
            />
          </button>
          <button onClick={() => setViewMode("archives")}>
            <FiArchive
              className={`h-7 w-7 ${viewMode === "archives" ? "text-blue-600" : "text-gray-500"}`}
            />
          </button>
        </div>
      </div>

      {/* === Views === */}
      {viewMode === "list" && (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {visibleClients.map((client, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border cursor-pointer transition duration-200 overflow-hidden"
            >
              <PosterImage
                poster={`http://127.0.0.1:8000/media/${client.photo}`}
                to={`/client/${client.post}`}
              />
              <div className="p-3">
                <h2 className="font-semibold text-base mb-1 truncate">{client.post_name}</h2>
                <p className="text-sm text-gray-600 truncate">
                  {client.gender} • {client.religion}
                </p>
                <p className="text-xs text-gray-500">
                  {client.has_exp ? "Has Experience" : "No Experience"}
                </p>
                {currUser?.role === "director" && (
                  <div>
                    <span className="text-sm">{client.post_name}: </span>
                    <span className="text-sm">{client.client_phone}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
          {visibleClients.length === 0 && (
            <p className="col-span-full text-center text-gray-500">No clients found.</p>
          )}
        </div>
      )}

      {viewMode === "chosen" && (
        <ChosenList
          props={{
            user: currUser,
            clients: visibleClients,
            startDate: startDate,
            endDate: endDate,
          }}
        />
      )}

      {viewMode === "archives" && (
        <ArchiveManager
          user={currUser}
          onUploaded={() => console.log("Un fichier a été uploadé ✅")}
        />
      )}
    </div>
  );
};

export default ChosenPosts;
