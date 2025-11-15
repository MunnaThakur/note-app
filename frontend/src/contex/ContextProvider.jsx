import axios from 'axios';
import React, { createContext, useContext, useEffect, useState } from 'react'

const authContext = createContext();

const ContextProvider = ({children}) => {
  const [user, setUser] = useState(null)
  const login = (user)=>{
    setUser(user)
  }

  useEffect(()=>{
    const verifyUser = async () =>{
      try {
        const {data} = await axios.get('http://localhost:5000/api/auth/verify',
          {
            headers:{
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          },
        );
        if(data.success){
          setUser(data.user)
        }else{
          setUser(null)
        }
      } catch (error) {
        console.log("error", error.message);
      }
    }
    verifyUser()
  },[])

  const logout = ()=>{
    localStorage.removeItem("token")
    setUser(null)
  }

  return (
    <authContext.Provider value={{user, login, logout}}>
      {children}
    </authContext.Provider>
  )
}

export const useAuth = () => useContext(authContext)
export default ContextProvider