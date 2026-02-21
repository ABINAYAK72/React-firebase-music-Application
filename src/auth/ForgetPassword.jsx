import React, { useState } from 'react'
import Spinner from '../helpers/Spinner'
import { NavLink, useNavigate } from 'react-router-dom'
import { sendPasswordResetEmail } from 'firebase/auth'
import toast from 'react-hot-toast'
import { __AUTH } from '../backend/FirabaseConfig';
const ForgetPassword = () => {
    let navigate = useNavigate()
    let[email,setEmail]=useState("")
     let[isLoading,setIsLoading]=useState(false)
    const handleChange=(e)=>{
        setEmail(e.target.value)
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try {
           await sendPasswordResetEmail(__AUTH,email)
           toast.success("reset link sent to mail ")
           navigate("/auth/login")
            
        } catch (error) {
            toast.success(error.message)
            
        }
    }
  return (
    <section className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center'>
                <div className='w-[30%] bg-slate-700 p-4 rounded-lg'>
                    <header>
                        <h1 className='text-center text-3xl'>Reset Password</h1>
                    </header>
                    <main className='p-2'>
                        <form className='flex flex-col gap-2' onSubmit={handleSubmit}>
                            
                            <div>
                            <label htmlFor="email" className='block text-xl'>Email</label>
                            <input type="email" id='email' placeholder='Enter Email' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2'onChange={handleChange} name = "email" value={email}  />
                            </div>
                            
                            
                            <div className='text-center my-2'>
                                <button className=' rounded-md p-2 bg-blue-600 py-2 cursor-pointer w-[100%] hover:bg-blue-800 text-xl'>Reset password</button>
                            </div>
                        
                            <div className='mt-2 text-center'>
                            
                            <NavLink to = "/auth/login" className="w-[100%] bg-red-600 block py-2 rounded-lg font-semibold hover:bg-red-700">Cancel</NavLink>
                        </div>
                        </form>
                    </main>
             
                </div>
                {isLoading && <Spinner/>}
            </section>
  )
}

export default ForgetPassword