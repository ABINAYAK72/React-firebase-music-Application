import React, { useContext, useState } from 'react';
import { AuthContextAPI } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth';
import { FaEye, FaEyeSlash } from "react-icons/fa";

const UpdatePassword = () => {
  let { authUser } = useContext(AuthContextAPI);
  let [oldPassword, setOldPassword] = useState('');
  let [newPassword, setNewPassword] = useState('');
  let [confirmPassword, setConfirmPassword] = useState('');
  let [showOldPassword, setShowOldPassword] = useState(false);
  let [showNewPassword, setShowNewPassword] = useState(false);
  let [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!authUser) {
      toast.error('User not authenticated.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    if (!newPassword) {
      toast.error('Please enter a new password.');
      return;
    }

    try {
      const credential = EmailAuthProvider.credential(authUser.email, oldPassword);
      await reauthenticateWithCredential(authUser, credential);

      await updatePassword(authUser, newPassword);
      toast.success('Password updated successfully.');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="h-[100%] w-[100%] flex items-center justify-center">
      <article className="min-h-[400px] w-[600px] bg-slate-900 rounded-xl p-4">
        <h2 className="text-2xl font-semibold text-center">Update Password</h2>
        <form className="mt-5 flex flex-col gap-3" onSubmit={handleSubmit}>
          <div className='relative'>
            <label htmlFor="oldpassword" className="block text-[20px]">
              Old Password
            </label>
            <input
              type={showOldPassword ? "text" : "password"}
              id="oldpassword"
              placeholder="Enter Your Old Password"
              className="outline-none bg-white py-2 px-4 w-[100%] rounded-lg text-black"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
            <span
              className="absolute right-3 top-10 cursor-pointer text-gray-600" // Added text-gray-600
              onClick={() => setShowOldPassword(!showOldPassword)}
            >
              {showOldPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <div className='relative'>
            <label htmlFor="newpassword" className="block text-[20px]">
              New Password
            </label>
            <input
              type={showNewPassword ? "text" : "password"}
              id="newpassword"
              placeholder="Enter Your New Password"
              className="outline-none bg-white py-2 px-4 w-[100%] rounded-lg text-black"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <span
              className="absolute right-3 top-10 cursor-pointer text-gray-600" // Added text-gray-600
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              {showNewPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <div className='relative'>
            <label htmlFor="confirmpassword" className="block text-[20px]">
              Confirm Password
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmpassword"
              placeholder="Enter Your Confirm Password"
              className="outline-none bg-white py-2 px-4 w-[100%] rounded-lg text-black"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <span
              className="absolute right-3 top-10 cursor-pointer text-gray-600" // Added text-gray-600
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          <div>
            <button className="w-[35%] py-2 ml-45 mt-2 rounded-full bg-blue-600 text-xl cursor-pointer hover:bg-blue-800">
              Update Password
            </button>
          </div>
        </form>
      </article>
    </section>
  );
};

export default UpdatePassword;