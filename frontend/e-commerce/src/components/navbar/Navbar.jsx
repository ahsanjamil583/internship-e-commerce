import { AiOutlineShoppingCart } from "react-icons/ai";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { IoPersonCircleSharp } from "react-icons/io5";
import { useContext, useState } from "react";
import { ECommerceContext } from "../../context/Context";
import { RiLock2Fill } from "react-icons/ri";
import { LuMessageCircleMore } from "react-icons/lu";
import { FaHeart, FaBars, FaTimes } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, products, searchSpecificProduct, search } = useContext(ECommerceContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  let cart = JSON.parse(localStorage.getItem("cartItem"));
  

  return (
    <div className="w-full p-4 bg-white shadow sticky top-0 z-50">
      <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <RiLock2Fill className="text-blue-500 text-3xl md:text-4xl" />
          <span
            className="text-blue-500 font-bold text-2xl md:text-3xl cursor-pointer"
            onClick={() => navigate("/")}
          >
            Brand
          </span>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl mx-4">
          <div className="relative flex items-center w-full">
            <input
              className="bg-white border-blue-500 border-2 rounded-l-lg p-2 w-full h-12"
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={searchSpecificProduct}
            />
            <select className="bg-white h-12 border-t-2 border-b-2 border-blue-500 px-2">
              <option value="">Home</option>
              <option value="">All</option>
              <option value="">Fashion</option>
              <option value="">Design</option>
            </select>
            <button className="bg-blue-500 text-white h-12 px-4 rounded-r-lg" onClick={searchSpecificProduct}>
              <IoIosSearch className="text-xl" />
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <img
              src={user?.image}
              className="w-9 h-9 rounded-full cursor-pointer"
              alt="Profile"
              onClick={() => navigate("/profile")}
            />
          ) : (
            <IoPersonCircleSharp
              className="text-3xl cursor-pointer"
              onClick={() => navigate("/login")}
            />
          )}
          <LuMessageCircleMore className="text-2xl cursor-pointer" />
          <FaHeart className="text-2xl cursor-pointer" />
          <div
            className="relative cursor-pointer"
            onClick={() => navigate("/cart")}
          >
            <AiOutlineShoppingCart className="text-2xl" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cart?.length}
            </span>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            className="bg-white border-1 border-black"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <IoIosSearch className="text-2xl" />
          </button>
          <button
            className="bg-white border-1 border-black"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="md:hidden mt-4">
          <div className="relative flex">
            <input
              className="bg-white border-blue-500 border-2 rounded-l-lg p-2 w-full h-12"
              type="text"
              placeholder="Search..."
            />
            <button className="bg-blue-500 text-white h-12 px-4 rounded-r-lg">
              <IoIosSearch className="text-xl" />
            </button>
          </div>
        </div>
      )}

      <div className="hidden md:flex justify-between items-center mt-4 pt-2 border-t border-gray-200">
        <div className="flex items-center gap-6">
          <button className="flex items-center gap-1 bg-blue-50 px-3 py-2 rounded-lg">
            <FaBars /> <span>Categories</span> <IoMdArrowDropdown />
          </button>
          <nav className="flex items-center gap-6">
            <a href="/products" className="hover:text-blue-500">
              All Products
            </a>
            <a href="/hot-offers" className="hover:text-blue-500">
              Hot Offers
            </a>
            <a href="/gift-boxes" className="hover:text-blue-500">
              Gift Boxes
            </a>
            <a href="/about" className="hover:text-blue-500">
              About
            </a>
            <a href="/contact" className="hover:text-blue-500">
              Contact
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            English, USD <IoMdArrowDropdown />
          </div>
          <div className="flex items-center gap-1">
            Ship to <IoMdArrowDropdown />
          </div>
          <a href="/dashboard" className="hover:text-blue-500">
            Admin Panel
          </a>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <button className="flex items-center gap-2 w-full p-2 bg-gray-100 rounded-lg">
                <FaBars /> <span>All Categories</span>{" "}
                <IoMdArrowDropdown className="ml-auto" />
              </button>
              <a href="/products" className="p-2 hover:text-blue-500">
                All Products
              </a>
              <a href="/hot-offers" className="p-2 hover:text-blue-500">
                Hot Offers
              </a>
              <a href="/gift-boxes" className="p-2 hover:text-blue-500">
                Gift Boxes
              </a>
              <a href="/about" className="p-2 hover:text-blue-500">
                About
              </a>
              <a href="/contact" className="p-2 hover:text-blue-500">
                Contact
              </a>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between p-2">
                <span>Language</span>
                <div className="flex items-center gap-1">
                  English, USD <IoMdArrowDropdown />
                </div>
              </div>
              <div className="flex items-center justify-between p-2">
                <span>Ship to</span>
                <div className="flex items-center gap-1">
                  <IoMdArrowDropdown />
                </div>
              </div>
              <a href="/dashboard" className="p-2 hover:text-blue-500">
                Admin Panel
              </a>
            </div>

            <div className="flex justify-around items-center pt-4 border-t border-gray-200">
              {user ? (
                <img
                  src={user?.image}
                  className="w-10 h-10 rounded-full cursor-pointer"
                  alt="Profile"
                  onClick={() => navigate("/profile")}
                />
              ) : (
                <IoPersonCircleSharp
                  className="text-3xl cursor-pointer"
                  onClick={() => navigate("/login")}
                />
              )}
              <LuMessageCircleMore className="text-2xl cursor-pointer" />
              <FaHeart className="text-2xl cursor-pointer" />
              <div
                className="relative cursor-pointer"
                onClick={() => navigate("/cart")}
              >
                <AiOutlineShoppingCart className="text-2xl" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart?.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
