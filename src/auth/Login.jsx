import React, { useContext, useState } from 'react'
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa6";
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../helpers/Spinner';
import { sendEmailVerification, signInWithEmailAndPassword } from 'firebase/auth';
import toast from 'react-hot-toast';
import { __AUTH } from '../backend/FirabaseConfig';
import { AuthContextAPI } from '../context/AuthContext';

const Login = () => {
  let [togglePassword,setTogglePassword] = useState(false)
  let[isLoading,setIsLoading]=useState(false)
  let [data,setData]=useState({
    email:"",
    password:""
  })

  let{email,password}=data;
  let navigate=useNavigate()
  let {setAuthUser}=useContext(AuthContextAPI)
  


  let handleChange=(e)=>{
    let value = e.target.value
    let key= e.target.name
    setData({...data,[key]:value})
}
  const handleSubmit=async(e)=>{
    e.preventDefault()

    try {
      setIsLoading(true)
    let obj=await signInWithEmailAndPassword(__AUTH,email,password)
    // 
    let user=obj.user
    console.log(user);
    if(user.emailVerified===true){
      toast.success('Login Successful')
      setAuthUser(user)
      navigate("/")
    }
    else{
      toast.error("error")
      sendEmailVerification(user)
    }
    
      
    } catch (error) {
      toast.error(error.message)
      
    }
    finally{
      setIsLoading(false)
 }
    
  }
  return (
    <section className='h-[calc(100vh-70px)] w-[100%] bg-slate-900 flex justify-center items-center'>
            <div className='w-[30%] bg-slate-700 p-4 rounded-lg'>
                <header>
                    <h1 className='text-center text-3xl'>LOGIN</h1>
                </header>
                <main className='p-2'>
                    <form className='flex flex-col gap-2' onSubmit={handleSubmit}>
                        
                        <div>
                        <label htmlFor="email" className='block text-xl'>Email</label>
                        <input type="email" id='email' placeholder='Enter Email' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2'onChange={handleChange} name = "email" value={email}  />
                        </div>
                        <div className='relative'>
                        <label htmlFor="password" className='block text-xl'>Password</label>
                        <input type={togglePassword? "text":"password"} id='password' placeholder='Enter Password' className='outline-none border-1 w-[100%] py-1 my-1 rounded-md pl-2'onChange={handleChange} name = "password" value={password}  />
                        {togglePassword ? (<FaEye className='absolute top-10 right-3 cursor-pointer' 
                        onClick = {()=> setTogglePassword(!togglePassword)}/>):(<FaEyeSlash  className='absolute top-10 right-3 cursor-pointer'
                        onClick={()=>setTogglePassword(!togglePassword)}/>)}
                        </div>
                        
                        <div className='text-center my-2'>
                            <button className=' rounded-md p-2 bg-blue-600 py-2 cursor-pointer w-[100%] hover:bg-blue-800 text-xl'>Login</button>
                        </div>
                        <div className='mt-2 text-center'>
                            <span>Don't have an account?</span>
                            <NavLink to = "/auth/register" className="text-red-500 ml-2">Register</NavLink>
                        </div>
                        <div className='mt-1 text-center'>
                            
                            <NavLink to = "/auth/forget-password" className="">Forget Password?</NavLink>
                        </div>
                    </form>
                </main>
    
            </div>
            {isLoading && <Spinner/>}
        </section>
  )
}

export default Login