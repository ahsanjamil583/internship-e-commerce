import React, { useContext, useEffect, useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import { IoIosArrowForward } from "react-icons/io";
import Footer from "../../components/footer/Footer";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaBars, FaRegHeart, FaTimes } from "react-icons/fa";
import { IoGridOutline } from "react-icons/io5";
import { ECommerceContext } from "../../context/Context";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const navigate = useNavigate();
  const { products, getSpecificProduct, getProductsByCategory, productByCategory, getAllProducts, search, filteredProductsBySearch } = useContext(ECommerceContext);
  const [isGrid, setIsGrid] = useState(true);
  const [isStraight, setIsStraight] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
 

  const displayedProducts = selectedCategory || selectedLocation ? productByCategory : products;
  const productsToShow = search.trim() !== "" ? filteredProductsBySearch : displayedProducts;


  useEffect(() => {
    if (selectedCategory || selectedLocation) {
      getProductsByCategory(selectedCategory, selectedLocation);
    } else {
      getAllProducts();
    }
  }, [selectedCategory, selectedLocation]);

  function handleGirdOrNot() {
    setIsGrid(true);
    setIsStraight(false);
  }

  function handleIsStraightOrNot() {
    setIsStraight(true);
    setIsGrid(false);
  }


  

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      
      <div className="px-4 lg:px-8 pt-4">
        <p className="flex flex-wrap items-center text-sm text-gray-500 gap-1">
          Home <IoIosArrowForward className="mt-[3px]" /> Clothings{" "}
          <IoIosArrowForward className="mt-[3px]" /> Men's Wear{" "}
          <IoIosArrowForward className="mt-[3px]" /> Summer Clothing
        </p>
      </div>

      <div className="lg:hidden px-4 mt-4">
        <button 
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg w-full justify-center shadow-sm"
        >
          {showMobileFilters ? <FaTimes /> : <FaBars />}
          Filters
        </button>
      </div>

      <div className="flex flex-col lg:flex-row px-4 lg:px-8">
        <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 mt-5 pr-4`}>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="border-b border-gray-200 pb-4">
              <p className="font-bold text-gray-800 mb-3">Category</p>
              <ul className="space-y-2">
                <li onClick={() => setSelectedCategory("Clothing")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "Clothing" ? 'text-blue-600' : ''}`}>Clothing</li>
                <li onClick={() => setSelectedCategory("SmartPhones")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "SmartPhones" ? 'text-blue-600' : ''}`}>SmartPhones</li>
                <li onClick={() => setSelectedCategory("Digital")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "Digital" ? 'text-blue-600' : ''}`}>Watches</li>
                <li onClick={() => setSelectedCategory("FootWear")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "FootWear" ? 'text-blue-600' : ''}`}>FootWear</li>
                <li onClick={() => setSelectedCategory("Ultra Book")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "Ultra Book" ? 'text-blue-600' : ''}`}>Laptop</li>
                <li onClick={() => setSelectedCategory("IPad Pro")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "IPad Pro" ? 'text-blue-600' : ''}`}>Tab</li>
                <li onClick={() => setSelectedCategory("Electronics")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "Electronics" ? 'text-blue-600' : ''}`}>HeadPhones</li>
                <li onClick={() => setSelectedCategory("Home & Kitchen")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "Home & Kitchen" ? 'text-blue-600' : ''}`}>Home & Kitchen</li>
                <li onClick={() => setSelectedCategory("Playing")} className={`cursor-pointer hover:text-blue-600 ${selectedCategory === "Playing" ? 'text-blue-600' : ''}`}>Toys</li>
                <li onClick={() => setSelectedCategory("")} className="text-blue-500 cursor-pointer hover:text-blue-600">See All</li>
              </ul>
            </div>

            <div className="border-b border-gray-200 py-4">
              <p className="font-bold text-gray-800 mb-3">Locations</p>
              <div className="space-y-2">
                <button onClick={() => setSelectedLocation("Karachi")} className={`w-full  px-3 py-1 rounded hover:bg-blue-600 hover:text-white text-center bg-white border-1 border-black ${selectedLocation === "Karachi" ? 'bg-blue-50 text-blue-600' : ''}`}>Karachi</button>
                <button onClick={() => setSelectedLocation("Lahore")} className={`w-full  px-3 py-1 rounded hover:bg-blue-600 hover:text-white text-center bg-white border-1 border-black ${selectedLocation === "Lahore" ? 'bg-blue-50 text-blue-600' : ''}`}>Lahore</button>
                <button onClick={() => setSelectedLocation("Islamabad")} className={`w-full px-3 py-1 rounded hover:bg-blue-600 hover:text-white text-center bg-white border-1 border-black ${selectedLocation === "Islamabad" ? 'bg-blue-50 text-blue-600' : ''}`}>Islamabad</button>
                <button onClick={() => setSelectedLocation("Balochistan")} className={`w-full  px-3 py-1 rounded hover:bg-blue-600 hover:text-white text-center bg-white border-1 border-black ${selectedLocation === "Balochistan" ? 'bg-blue-50 text-blue-600' : ''}`}>Balochistan</button>
              </div>
              <p onClick={() => setSelectedLocation("")} className="text-blue-500 mt-2 cursor-pointer text-sm">See All</p>
            </div>

            <div className="border-b border-gray-200 py-4">
              <p className="font-bold text-gray-800 mb-3">Features</p>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-1 rounded hover:bg-blue-50">Metalic</button>
                <button className="w-full text-left px-3 py-1 rounded hover:bg-blue-50">*gb Ram</button>
                <button className="w-full text-left px-3 py-1 rounded hover:bg-blue-50">Smart Watch</button>
              </div>
              <p className="text-blue-500 mt-2 cursor-pointer text-sm">See All</p>
            </div>

          </div>
        </div>

        <div className="flex-1 mt-6 lg:mt-0">
          <div className="bg-white border border-gray-300 rounded-lg flex flex-col sm:flex-row justify-between items-center p-4 mb-6 shadow-sm">
            <p className="text-sm sm:text-base text-gray-700 mb-2 sm:mb-0">
              Showing <span className="font-bold text-gray-900">{displayedProducts.length}</span> out of{" "}
              <span className="font-bold text-gray-900">{products.length}</span> products
            </p>
            <div className="flex items-center space-x-3">
              <select className="border border-gray-300 bg-white rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
                <option>Sort by: Relevance</option>
                <option>Sort by: Latest</option>
                <option>Sort by: Low to High</option>
                <option>Sort by: High to Low</option>
              </select>
              <div className="flex space-x-2">
                <button 
                  onClick={handleIsStraightOrNot}
                  className={`p-2 rounded bg-gray-200 ${isStraight ? 'bg-gray-200' : ''}`}
                >
                  <FaBars className="text-lg" />
                </button>
                <button 
                  onClick={handleGirdOrNot}
                  className={`p-2 rounded ${isGrid ? 'bg-gray-200' : ''}`}
                >
                  <IoGridOutline className="text-lg" />
                </button>
              </div>
            </div>
          </div>

          {isGrid && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {productsToShow.length > 0 ? (
                productsToShow
                .map((item) => (
                  <div
                    key={item._id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4">
                      <p className="font-bold text-gray-800 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">Category: {item.category}</p>
                      <p className="font-bold text-blue-600 mt-2">
                        Rs.{item.price} <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
                        <span className="text-xs text-gray-500 ml-1">4.5</span>
                      </p>
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex justify-between items-center mt-4">
                        <a 
                          onClick={() => {getSpecificProduct(item._id); navigate(`/detail/${item._id}`)}}
                          className="text-blue-600 hover:text-blue-800 text-sm hover:underline cursor-pointer"
                        >
                          View Details
                        </a>
                        <p className="text-gray-400 hover:text-red-500 text-xl">
                          <FaRegHeart />
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-10">
                  <p className="text-gray-500">No products found</p>
                </div>
              )}
            </div>
          )}

          {isStraight && (
            <div className="space-y-4">
              {productsToShow.length > 0 ? (
                productsToShow
                .map((item) => (
                  <div
                    key={item._id}
                    className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col md:flex-row">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full md:w-48 h-48 object-cover"
                      />
                      <div className="p-4 flex-1">
                        <p className="font-bold text-gray-800">{item.name}</p>
                        <p className="text-xs text-gray-500 mt-1">Category: {item.category}</p>
                        <p className="font-bold text-blue-600 mt-2">
                          Rs.{item.price} <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
                          <span className="text-xs text-gray-500 ml-1">4.5</span>
                        </p>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                          {item.description}
                        </p>
                        {item.size && (
                          <p className="text-sm text-gray-600 mt-1">
                            Size: {item.size}
                          </p>
                        )}
                        <div className="flex justify-between items-center mt-4">
                          <button 
                            onClick={() => {getSpecificProduct(item._id); navigate(`/detail/${item._id}`)}}
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            View Details
                          </button>
                          <button className="text-gray-400 hover:text-red-500">
                            <FaRegHeart />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <p className="text-gray-500">No products found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}