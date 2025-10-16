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
              className={`px-3 py-1 text-sm rounded-full ${
                client.has_exp
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {client.has_exp ? "Has Experience" : "No Experience"}
            </span>
          </div>

          {/* Details */}
          <div className="space-y-2  text-gray-700 mb-6">
            <p>
              <strong className="text-gray-900">Created At:</strong>{" "}
              {new Date(client.created_at).toLocaleString()}
            </p>
          </div>

            { currUser?.role == "customer" && !client.is_taken && <button
            onClick={() => choosePost(client.id)}
            type="button"
              className="inline-flex items-center mx-4 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              Choose
            </button>}
          {/* CV Download */}
          {client.cv && (
            <a
              href={client.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-yellow-300 text-black rounded-lg shadow hover:bg-blue-700 transition"
            >
              📄 Download CV
            </a>
          )}
          {/* delete client */}
          {currUser?.role == 'it_manager' && (
            <span
            onClick={() => deletePost(client.id)}
              className="inline-flex items-center mx-4 px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition"
            >
              Delete
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default Client
