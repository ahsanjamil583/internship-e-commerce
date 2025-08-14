import React from 'react';
import Navbar from '../../components/navbar/Navbar';
import { useContext } from 'react';
import { ECommerceContext } from '../../context/Context';
import Footer from '../../components/footer/Footer';

export default function Profile() {
  const { user, logoutButton } = useContext(ECommerceContext);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300">
      <Navbar />
      <div className="flex flex-col md:flex-row mt-10 px-5 md:px-10 items-center md:items-start space-y-6 md:space-y-0 md:space-x-10">
        <img
          src={user?.image}
          alt="Profile"
          className="w-48 md:w-60 rounded-lg object-cover"
        />

        <div className="space-y-4 text-center md:text-left">
          <p className="font-semibold">
            <span className="font-bold text-lg">Name : </span> {user?.name}
          </p>
          <p className="font-semibold">
            <span className="font-bold text-lg">Email :</span> {user?.email}
          </p>
          <p className="font-semibold">
            <span className="font-bold text-lg">Role :</span> {user?.role}
          </p>
          <p>
            <span className="font-bold text-lg">Relationship :</span>{' '}
            <span className="font-semibold">UnMarried</span>
          </p>
          <p>
            <span className="font-bold text-lg">Status : </span>
            <span className="font-semibold">Self Employed</span>
          </p>
          <p>
            <span className="font-bold text-lg">About :</span>{' '}
            <span className="font-semibold whitespace-pre-line">
              I am a passionate learner with a strong dedication to personal and professional growth. Curious and {'\n'}
              hardworking, you embrace challenges as opportunities to improve. You communicate effectively, value teamwork, {'\n'}
              and constantly seek knowledge to achieve your goals. Your positive attitude and resilience inspire those around you.
            </span>
          </p>
          <button
            className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition mt-2"
            onClick={logoutButton}
          >
            Logout
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
