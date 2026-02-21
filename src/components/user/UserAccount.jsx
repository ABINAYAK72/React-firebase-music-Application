import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext'
import { NavLink } from 'react-router-dom'
import { UserContextAPI } from '../../context/UserContext'
import Spinner from '../../helpers/Spinner'

const UserAccount = () => {
  let{authUser}=useContext(AuthContextAPI)
  let {userProfile,isLoading}=useContext(UserContextAPI)
  return (
    <section className='h-[100%] w-[100%]  flex items-center justify-center'>

      <article className='min-h-[300px] w-[40%] bg-slate-900 rounded-xl p-4'>
        <header className='h-[110px] w-[100%] bg-slate-800 rounded-t-xl flex flex-col items-center'>
          <img src={authUser?.photoURL}  className='h-25 w-25 rounded-full -mt-16'alt="" />
          <h2 className='capitalize text-xl'>{authUser?.displayName}</h2>
          <p className='text-xl'>{authUser?.email}</p>

        </header>
        {userProfile? <div className='mt-2'>
          <h2 className=' text-indigo-600 text-center text-3xl'>Personal Information</h2>
          <article className='flex flex-wrap mt-2 gap-4'>
            <div className='w-[48%] bg-slate-800 py-4 px-2 rounded-xl'>
              <h3 className='text-indigo-500 font-bold text-xl'>Phone Number </h3>
              <p>{userProfile?.phoneNumber}</p>
            </div>
            <div className='w-[48%] bg-slate-800 py-4 px-2 rounded-xl'>
              <h3 className='text-indigo-500 font-bold text-xl' >Date Of Birth </h3>
              <p>{userProfile?.dateOfBirth}</p>
            </div>
            <div className='w-[48%] bg-slate-800 py-4 px-2 rounded-xl'>
              <h3 className='text-indigo-500 font-bold text-xl'>Languages </h3>
              <p>{userProfile?.languages}</p>
            </div>
            <div className='w-[48%] bg-slate-800 py-4 px-2 rounded-xl'>
              <h3 className='text-indigo-500 font-bold text-xl'>Gender </h3>
              <p>{userProfile?.gender}</p>
            </div>
            <div className='w-[100%] bg-slate-800 py-4 px-2 rounded-xl'>
              <h3 className='text-indigo-500 font-bold text-xl'>Address</h3>
              <p>{userProfile?.address}</p>
            </div>
          </article>
        </div>:<>
        <div className='h-[150px] w-[100%] flex items-center justify-center flex-col gap-4'>
          <h2 className='text-lg'>User Data Not Found </h2>
          <NavLink to="/user-profile/update-profile" className="py-2 px-4 bg-blue-600 rounded-lg hover:bg-blue-800 ">Add User Data</NavLink>

        </div>
        </>}

      </article>
      {isLoading &&<Spinner/>}

    </section>
  )
}

export default UserAccount