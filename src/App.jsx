import { Routes, Route, useNavigate } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoute"
import api from "./axios"
import { useGlobal } from "./GlobalContext"
import { useEffect } from "react"
import HomeLayout from "./components/HomeLayout"
import ClientForm from "./pages/ClientForm"
import Clients from "./pages/Clients"
import Login from "./pages/Login"
import AddStaff from "./pages/AddStaff"
import Client from "./pages/Client"
import ChosenPosts from "./pages/ChosenPosts"
import { Hero } from "./components/Hero"
import Profile from "./pages/Profile"

const savedUser = localStorage.getItem("user")
// savedUser.role = 'director'
const user_id = savedUser ? JSON.parse(savedUser).id : null

const App = () =>{
  const { setCurrUser } = useGlobal()
  useEffect(() => {
    api.get(`users/?id=${user_id}`)
      .then(resp => {
        setCurrUser(resp.data[0])
      })
      .catch(err => console.error(err.response || err))
  },[])

return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />

      {/* Protected routes with layout */}
      <Route path="/about" element={
        <ProtectedRoute>
          <HomeLayout>
            <Hero/>
          </HomeLayout>
        </ProtectedRoute>
      }/>

      <Route path="/add-staff" element={
        <ProtectedRoute>
          <HomeLayout>
            <AddStaff />
          </HomeLayout>
        </ProtectedRoute>
      }/>

      <Route path="/register-client" element={
        <ProtectedRoute>
          <HomeLayout>
            <ClientForm />
          </HomeLayout>
        </ProtectedRoute>
      }/>

      <Route path="/" element={
        <ProtectedRoute>
          <HomeLayout>
            <Clients />
          </HomeLayout>
        </ProtectedRoute>
      }/>

      <Route path="/chosen-clients" element={
        <ProtectedRoute>
          <HomeLayout>
            <ChosenPosts />
          </HomeLayout>
        </ProtectedRoute>
      }/>

      <Route path="/client/:id" element={
        <ProtectedRoute>
          <HomeLayout>
            <Client />
          </HomeLayout>
        </ProtectedRoute>
      }/>

     <Route path="/profile" element={
        <ProtectedRoute>
          <HomeLayout>
            <Profile />
          </HomeLayout>
        </ProtectedRoute>
      }/>

      {/* Add more pages inside HomeLayout */}
    </Routes>
  )
}

export default App
