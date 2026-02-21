import React, { useContext, useState } from 'react';
import { Navigate, NavLink, useNavigate } from 'react-router-dom';
import { MdDelete } from 'react-icons/md';
import { AuthContextAPI } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { deleteUser } from 'firebase/auth';

const DeleteAccountLink = () => {
  const { authUser } = useContext(AuthContextAPI);
  const navigate = useNavigate();
  let [text, seText] = useState('');

  let handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (text.toLowerCase().trim() === 'delete account') {
        await deleteUser(authUser);
        toast.success('account deleted');
        navigate('/'); 
      } else {
        toast.error('invalid input');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="fixed top-80 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
      <section className="flex h-[100%] w-[100%] items-center justify-center">
        <article className="min-h-[300px] w-[100%] bg-slate-900 rounded-xl p-4">
          <h2 className="text-center text-2xl">Delete Account</h2>
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col">
            <div>
              <h3>Are you Sure? you Want to Delete The Account</h3>
              <h3>If Yes ?Enter Delete Account !</h3>
            </div>
            <input
              type="text"
              placeholder="Enter Delete account"
              name="text"
              value={text}
              onChange={(e) => seText(e.target.value)}
              className="outline-none w-full bg-white py-2 px-4 rounded-lg text-black"
            />
            <button
              type="submit"
              className="py-2 w-full bg-red-500 gap-4 px-4 mt-5 rounded-lg cursor-pointer"
            >
              Delete Account
            </button>
          </form>
        </article>
      </section>
    </div>
  );
};

export default DeleteAccountLink;