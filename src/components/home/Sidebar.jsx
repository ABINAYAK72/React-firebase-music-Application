import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdAccountBox } from "react-icons/md";
import { BiSolidMusic } from "react-icons/bi";


const Sidebar = () => {
  return (
    
        <div className='h-[calc(100vh-70px)] sticky top-[70px]  w-[20%] bg-slate-700 px-4 py-8 shrink-0'>
                <ul className='flex flex-col gap-2'>
                    <li>
                        <NavLink to="/" end className={(obj)=>{
                      let {isActive}=obj
                      return ` flex items-center gap-2 w-[100%]  py-2  px-4  rounded-lg text-m cursor-pointer hover:bg-blue-800 ${isActive&&"bg-blue-600"}`
                    }}> <span><MdAccountBox /></span><span> Dashboard</span></NavLink>
                    </li>
        
        
                    
        
        
                </ul>
            </div>
      
    
  )
  
}

export default Sidebar
