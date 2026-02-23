import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import api from "../axios"
import { VideoPlayer } from "../components/VideoPlayer"
import { useGlobal } from "../GlobalContext"

const Client = () => {
  const [client, setClient] = useState(null)
  const [loading, setLoading] = useState(true)
  const { id } = useParams()
  const navigate = useNavigate()
  const { currUser } = useGlobal()

  useEffect(() => {
    if (!id) return
    api
      .get(`post/${id}/`)
      .then((res) => setClient(res.data))
      .catch((err) => console.error("Error fetching client:", err))
      .finally(() => setLoading(false))
  }, [id])

  const choosePost = (postId) => {
    api.post(`post/${postId}/take/`)
      .then(resp => navigate('/'))
      .catch(err => console.error(err.response?.data || err.message));
  };

  const deletePost = (postId) => {
    api.delete(`post/${postId}/`)
      .then(resp => navigate('/'))
      .catch(err => console.error(err.response || err))
  }


  if (loading) return <p className="p-6">Loading...</p>
  if (!client) return <p className="p-6 text-red-500">Client not found.</p>

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Video */}
        {client.video && (
          <VideoPlayer
            src={client.video}
            poster={client.photo}
          />
        )}

        {/* Info */}
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{client.full_name}</h1>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
              {client.gender}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full capitalize">
              {client.religion}
            </span>
            <span
              className={`px-3 py-1 text-sm rounded-full ${client.has_exp
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-600"
                }`}
            >
              {client.has_exp ? "Has Experience" : "No Experience"}
            </span>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-gray-50 p-6 rounded-xl">
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Passport Number</p>
                <p className="text-lg font-mono text-gray-900">{client.passport_number || "N/A"}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">Created Date</p>
                <p className="text-lg text-gray-900">{new Date(client.created_at).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {currUser?.role == "customer" && !client.is_taken && (
                <button
                  onClick={() => choosePost(client.id)}
                  type="button"
                  className="w-full md:w-max md:px-10 flex justify-center items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transform hover:-translate-y-0.5 transition-all text-center mx-auto"
                >
                  Adopt as Employee
                </button>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-4 mb-4">
            {client.cv && (
              <a
                href={client.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial md:px-8 flex justify-center items-center px-4 py-3 bg-yellow-400 text-yellow-900 font-bold rounded-xl shadow hover:bg-yellow-500 transition-colors"
              >
                📄 Download CV
              </a>
            )}
            {client.passport_copy && (
              <a
                href={client.passport_copy}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial md:px-8 flex justify-center items-center px-4 py-3 bg-green-500 text-white font-bold rounded-xl shadow hover:bg-green-600 transition-colors"
              >
                🪪 Passport Copy
              </a>
            )}
          </div>
          {/* delete client */}
          {currUser?.role == 'it_manager' && (
            <button
              onClick={() => deletePost(client.id)}
              className="w-full md:w-max md:px-8 mx-auto mt-4 px-4 py-3 bg-red-50 text-red-600 font-bold rounded-xl border-2 border-red-200 hover:bg-red-600 hover:text-white transition-all"
            >
              Permanently Delete
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Client
