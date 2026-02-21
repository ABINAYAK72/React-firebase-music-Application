import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountBox } from "react-icons/md";
import { ImFilePicture } from "react-icons/im";
import { ImProfile } from "react-icons/im";
import { TbLockPassword } from "react-icons/tb";
import { MdDelete } from "react-icons/md";


const UserSidebar = () => {
  return (
    <div className='h-[100%] w-[20%] bg-slate-600 px-4 py-8 shrink-0'>
        <ul className='flex flex-col gap-2'>
            <li>
                <NavLink to="/user-profile" end className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}> <span><MdAccountBox /></span><span>My Account</span></NavLink>
            </li>


            <li>
            <NavLink to="/user-profile/update-picture" className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}><span><ImFilePicture /></span> <span>Update Picture</span></NavLink>
            </li>

            <li>
            <NavLink to="/user-profile/update-profile" className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}> <span><ImProfile /></span><span>Update Profile</span></NavLink>
            </li>

            <li>
            <NavLink to="/user-profile/update-password" className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}> <span><TbLockPassword /></span><span>Update Password</span></NavLink>
            </li>
            <li>
            <NavLink to="/user-profile/delete-account" className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-red-800 ${isActive&&"bg-red-600"}`
            }}> <span><MdDelete /></span><span>Delete Account</span></NavLink>
            </li>


        </ul>
    </div>
  )
}

export default UserSidebar