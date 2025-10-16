import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [token, setToken] = useState(null)

  useEffect(() => {
    setToken(localStorage.getItem('access'))
  },[])

  const [ currUser, setCurrUser] = useState(null)

  const [formData, setFormData] = useState({
    role: "",
    full_name: "",
    phone_number: "",
    email: "",
    password: "",
  })

  const [err, setErr] = useState(null)


  return (
    <GlobalContext.Provider
      value={{
        token,
        formData, setFormData,
         currUser, setCurrUser,
         err, setErr,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);
