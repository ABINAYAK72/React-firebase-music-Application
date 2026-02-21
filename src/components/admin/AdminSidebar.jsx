import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountBox } from "react-icons/md";
import { BiSolidMusic } from "react-icons/bi";


const AdminSidebar = () => {
  return (
    <div className='h-[calc(100vh-70px)] sticky top-[70px]  w-[20%] bg-slate-600 px-4 py-8 shrink-0'>
        <ul className='flex flex-col gap-2'>
            <li>
                <NavLink to="/admin" end className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}> <span><MdAccountBox /></span><span>Admin Dashboard</span></NavLink>
            </li>


            <li>
            <NavLink to="/admin/add-album" className={(obj)=>{
              let {isActive}=obj
              return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
            }}><span><BiSolidMusic /></span> <span>Add Albums</span></NavLink>
            </li>


        </ul>
    </div>
  )
}

export default AdminSidebar