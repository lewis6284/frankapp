import { useState, useEffect } from "react";
import api from "../axios";
import { FiUpload, FiTrash2, FiFileText } from "react-icons/fi";

const ArchiveManager = () => {
  const [file, setFile] = useState(null);
  const [archives, setArchives] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // nombre d’archives par page

  // Charger tous les fichiers
  const fetchArchives = async () => {
    try {
      const res = await api.get("/archives/");
      setArchives(res.data);
    } catch (err) {
      console.error("Failed to fetch archives:", err);
    }
  };

  useEffect(() => {
    fetchArchives();
  }, []);

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      await api.post("/archives/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      setError("");
      setLoading(false);
      fetchArchives();
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.file || "Upload failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this archive?")) return;
    try {
      await api.delete(`/archives/${id}/`);
      fetchArchives();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(archives.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedArchives = archives.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="max-w-5xl mx-auto p-6 mt-16">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        📂 Archive Management
      </h1>

      {/* Upload Section */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            accept=".pdf,.doc,.docx,.xlsx,.csv,.jpg,.png"
            className="border border-gray-300 rounded-lg px-3 py-2 w-full sm:w-auto focus:ring focus:ring-green-300"
          />
          <button
            onClick={handleUpload}
            disabled={loading}
            className="bg-green-600 text-white px-5 py-2.5 rounded-lg hover:bg-green-700 flex items-center gap-2 shadow-md transition"
          >
            <FiUpload className="text-lg" />
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
        {file && <p className="text-sm text-gray-700 mt-3">📄 Selected: {file.name}</p>}
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </div>

      {/* List of Archives */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedArchives.length === 0 && (
          <p className="text-gray-500 text-center col-span-full">
            No archives found.
          </p>
        )}
        {paginatedArchives.map((archive) => (
          <div
            key={archive.id}
            className="p-5 bg-white rounded-xl shadow-md border border-gray-100 flex flex-col justify-between hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-100 text-green-600">
                <FiFileText />
              </div>
              <div>
                <p className="font-medium text-gray-800">{archive.name}</p>
                <p className="text-xs text-gray-500">
                  {new Date(archive.uploaded_at).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex justify-between items-center mt-auto">
              <a
                href={archive.file}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-medium hover:underline"
              >
                View
              </a>
              <button
                onClick={() => handleDelete(archive.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <FiTrash2 className="text-lg" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300"
          >
            ⬅ Prev
          </button>
          <span className="text-gray-700 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300"
          >
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
};

export default ArchiveManager;
