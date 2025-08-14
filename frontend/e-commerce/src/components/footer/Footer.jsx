import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t pt-10 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 text-sm">
        <div className="col-span-2 space-y-3">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-500 p-2 rounded-lg">
              <span className="text-white text-xl">📦</span>
            </div>
            <h1 className="text-xl font-bold text-blue-500">Brand</h1>
          </div>
          <p className="text-gray-500">
            Best information about the company goes here
          </p>
          <div className="flex space-x-4 text-gray-500 text-lg">
            <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
            <FaTwitter className="hover:text-blue-400 cursor-pointer" />
            <FaLinkedinIn className="hover:text-blue-700 cursor-pointer" />
            <FaInstagram className="hover:text-pink-600 cursor-pointer" />
          </div>
        </div>

        <div className="mt-4 md:mt-0">
          <h4 className="font-semibold mb-2 text-gray-700">About</h4>
          <ul className="space-y-1 text-gray-500">
            <li className="hover:text-blue-500 cursor-pointer">About Us</li>
            <li className="hover:text-blue-500 cursor-pointer">Find store</li>
            <li className="hover:text-blue-500 cursor-pointer">Categories</li>
            <li className="hover:text-blue-500 cursor-pointer">Blogs</li>
          </ul>
        </div>

        <div className="mt-4 md:mt-0">
          <h4 className="font-semibold mb-2 text-gray-700">Partnership</h4>
          <ul className="space-y-1 text-gray-500">
            <li className="hover:text-blue-500 cursor-pointer">About Us</li>
            <li className="hover:text-blue-500 cursor-pointer">Find store</li>
            <li className="hover:text-blue-500 cursor-pointer">Categories</li>
            <li className="hover:text-blue-500 cursor-pointer">Blogs</li>
          </ul>
        </div>

        <div className="mt-4 md:mt-0">
          <h4 className="font-semibold mb-2 text-gray-700">Information</h4>
          <ul className="space-y-1 text-gray-500">
            <li className="hover:text-blue-500 cursor-pointer">Help Center</li>
            <li className="hover:text-blue-500 cursor-pointer">Money Refund</li>
            <li className="hover:text-blue-500 cursor-pointer">Shipping</li>
            <li className="hover:text-blue-500 cursor-pointer">Contact us</li>
          </ul>
        </div>

        <div className="mt-4 md:mt-0">
          <h4 className="font-semibold mb-2 text-gray-700">For users</h4>
          <ul className="space-y-1 text-gray-500">
            <li className="hover:text-blue-500 cursor-pointer">Login</li>
            <li className="hover:text-blue-500 cursor-pointer">Register</li>
            <li className="hover:text-blue-500 cursor-pointer">Settings</li>
            <li className="hover:text-blue-500 cursor-pointer">My Orders</li>
          </ul>
        </div>

        <div className="mt-4 md:mt-0 col-span-1 md:col-span-2 lg:col-span-1">
          <h4 className="font-semibold mb-2 text-gray-700">Get app</h4>
          <div className="space-y-2">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="w-32 cursor-pointer hover:opacity-80"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="w-32 cursor-pointer hover:opacity-80"
            />
          </div>
        </div>
      </div>

      <div className="border-t mt-8 py-4 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm px-4 max-w-7xl mx-auto">
        <p className="mb-2 md:mb-0">© 2025 Ecommerce.</p>
        <div className="flex items-center space-x-1">
          <span className="hover:text-blue-500 cursor-pointer">English</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </footer>
  );
}
