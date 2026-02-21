import React, { useContext, useState } from 'react'
import { AuthContextAPI } from '../../context/AuthContext';
import { doc, setDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { __DB } from '../../backend/FirabaseConfig';
import { UserContextAPI } from '../../context/UserContext';
import Spinner from '../../helpers/Spinner'
import { useNavigate } from 'react-router-dom'


const UpdateProfile = () => {
  let[isLoading,setIsLoading]=useState(false)  
  let{authUser}=useContext(AuthContextAPI)
  let{userProfile}=useContext(UserContextAPI)
  let navigate = useNavigate()
  
  let[data,setData]=useState({
    phoneNo:userProfile?.phoneNumber,
    dob:userProfile?.dateOfBirth,
    languages:userProfile?.languages,
    gender:userProfile?.gender,
    address:userProfile?.address,

  })
  let{phoneNo,dob,languages,gender,address}=data;

  let handleChange=(e)=>{
    let key=e.target.name
    let value=e.target.value
    setData({...data,[key]:value})
  }

  let handleSubmit=async(e)=>{
    e.preventDefault();
    let{displayName,email,photoURL,uid}=authUser
    let payload={
      name:displayName,
      email:email,
      photo:photoURL,
      id:uid,
      phoneNumber:phoneNo,
      dateOfBirth:dob,
      gender:gender,
      languages:languages,
      address:address,
      role:"user"

    }
    try {
      console.log(payload);
      setIsLoading(true)
      
      let user_collection=doc(__DB,"user_profile",uid)
      await setDoc(user_collection,payload)
      toast.success("Details Added Successfully...")
      navigate("/auth/register")
    } catch (error) {
      toast.error(error.message)
      
    }
    finally{
      setIsLoading(false)
 }
 
    
    
  };
  
  return (
    <section className='h-[100%] w-[100%]  flex items-center justify-center'>
      <article className='min-h-[400px] w-[600px] bg-slate-900 rounded-xl p-4'>
        <h2 className='text-2xl font-semibold text-center'>Upload Profile Data</h2>

        <form className='mt-8 flex flex-col gap-4' onSubmit={handleSubmit}>
          <article className='flex gap-5'>
          <div className='flex flex-col gap-2 w-[48%]'>
            <label htmlFor="phoneNo" className='block text-[20px]'>Phone Number</label>
            <input type="tel" id='phoneNo' placeholder='Enter Your Phone No Here' className='outline-none bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='phoneNo' value={phoneNo}/>
          </div>

          <div className='flex flex-col gap-2 w-[48%]'>
            <label htmlFor="dob" className='block text-[20px]'>Date Of Birth</label>
            <input type="date" id='dob'className='outline-none bg-white py-2 px-4 rounded-lg text-black' placeholder='Enter Your D.O.B Here' onChange={handleChange} name='dob' value={dob} />
          </div>

          </article>




          <article className='flex gap-5'>
          <div className='flex flex-col gap-2 w-[48%]'>
            <label htmlFor="languages" className='block text-[20px]'>Languages</label>
            <input type="text" id='languages' placeholder='Enter Your Languages Here' className='outline-none bg-white py-2 px-4 rounded-lg text-black' onChange={handleChange} name='languages' value={languages} />
          </div>
          
          

          <div className='flex flex-col gap-2 w-[48%]'>
            <label htmlFor="gender" className='block text-[20px]'>Gender</label>
            <div className='flex gap-2  text-white text-lg'>
            <input type="radio" name='gender' onChange={handleChange} value="Male" checked={gender==="Male"} />
            <span>Male</span>
            <input type="radio" name='gender'onChange={handleChange} value="Female" checked={gender==="Female"}/>
            <span>Female</span>
            <input type="radio" name='gender' onChange={handleChange} value="Others" checked={gender==="Others"}/>
            <span>Others</span>
            </div>
          </div>
          
          </article>
          <article>
            <div>
            <label htmlFor="address" className='block text-[20px]'>Address</label>
            <textarea name="address" id="address" className='outline-none bg-white py-2 px-4 rounded-lg text-black w-[100%]' placeholder='Enter Your Residential Address' onChange={handleChange} value={address}></textarea>

            </div>
          </article>

          <article>
            <div>
              <button className='w-[100%] py-2  mt-2 rounded-lg bg-blue-600 text-xl cursor-pointer hover:bg-blue-800'>Submit</button>
            </div>
          </article>

          

        </form>

      </article>
      {isLoading && <Spinner/>}
    </section>
  )
}

export default UpdateProfile