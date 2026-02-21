import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContextAPI } from '../../context/AuthContext'
import { signOut } from 'firebase/auth'
import { __AUTH } from '../../backend/FirabaseConfig'
import toast from 'react-hot-toast'
import { UserContextAPI } from '../../context/UserContext'
import Spinner from '../../helpers/Spinner'


const Menu = () => {
  let{authUser}=useContext(AuthContextAPI)
  let{userProfile,isLoading}=useContext(UserContextAPI)
  let navigate =useNavigate()
  const logout=async()=>{
    
  
  try {

    await signOut(__AUTH)
    toast.success("Logged out")
    navigate("/auth/login")
  } catch (error) {
    toast.error(error.message)
  }
}
  return (
    <aside>
        <ul className='flex gap-3 font-semibold text-m items-center'>
          {userProfile?.role==="admin"&& authUser && (
        <li><NavLink to="/admin" className={(obj)=>{
              let {isActive}=obj
              return `  py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}>Admin</NavLink></li>)}
          
            <li><NavLink to="/" className={(obj)=>{
              let {isActive}=obj
              return `  py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}>Home</NavLink></li>

            {authUser ?(<><li ><button  className="py-1 px-4 rounded-lg cursor-pointer hover:bg-blue-800" onClick={logout}>LogOut</button></li>
              <li>
                <NavLink to ="/user-profile">
                  <img src={authUser.photoURL} alt="" className='h-[30px] w-[30px] rounded-full' />
                </NavLink>
              </li>
            </>):(<>
              <li ><NavLink to="auth/login" className={(obj)=>{
              let {isActive}=obj
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}>Login</NavLink></li>

            <li ><NavLink to="auth/register" className={(obj)=>{
              let {isActive}=obj
              return `py-2 px-4 rounded-lg cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}>Register</NavLink></li>
            </>)}
            
        </ul>
        {isLoading && <Spinner/>}
    </aside>
  )
}

export default Menu