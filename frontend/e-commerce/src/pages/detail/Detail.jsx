import React, { useContext, useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import { ECommerceContext } from "../../context/Context";
import { IoIosArrowForward } from "react-icons/io";
import Footer from "../../components/footer/Footer";
import { TfiWorld } from "react-icons/tfi";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { TiTick } from "react-icons/ti";
import { useNavigate } from "react-router-dom";

export default function Detail() {
  const navigate = useNavigate();
  const { products, addToCart, getSpecificProduct } = useContext(ECommerceContext);
  let productString = localStorage.getItem("specificProduct");
  let product = productString ? JSON.parse(productString) : null;
  const images = Array(5).fill(product?.image);
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      
      <div className="px-4 pt-4">
        <p className="flex flex-wrap items-center text-sm text-gray-500 gap-1">
          <span className="hover:text-blue-500 cursor-pointer">Home</span>
          <IoIosArrowForward className="text-xs" />
          <span className="hover:text-blue-500 cursor-pointer">Products</span>
          <IoIosArrowForward className="text-xs" />
          <span className="hover:text-blue-500 cursor-pointer">Category</span>
          <IoIosArrowForward className="text-xs" />
          <span>Product</span>
        </p>
      </div>

      <div className="w-full md:w-[90%] max-w-[1000px] shadow-lg flex flex-col md:flex-row bg-white mx-auto rounded-lg mt-4 md:mt-10 p-4 md:p-6">
        <div className="w-full md:w-2/5 md:pr-6">
          <img
            src={product?.image}
            className="h-64 md:h-[300px] w-full object-contain rounded-lg mb-4"
            alt={product?.name}
          />
          <div className="grid grid-cols-5 gap-2 bg-gray-100 p-1 rounded">
            {images.map((item, index) => (
              <img
                className="w-full h-16 border border-gray-200 rounded cursor-pointer object-contain bg-white"
                key={index}
                src={item}
                alt={`Thumbnail ${index}`}
              />
            ))}
          </div>
        </div>

        <div className="w-full md:w-2/5 md:pr-6 mt-6">
          <span className="text-green-600 font-medium mr-2 flex items-center">
            <TiTick className="text-2xl" />
            In stock
          </span>
          <h1 className="text-xl md:text-2xl font-bold mb-2">
            {product?.name || "Realme Narzo 60 5G"}
          </h1>
          <p className="text-lg md:text-xl font-bold text-red-600 mb-4">
            <span className="text-gray-500 text-base md:text-lg">Price:</span> Rs.
            {product?.price || "16999"}
          </p>
          <div className="flex items-center mb-2">
            <span className="text-yellow-400 text-lg md:text-xl">⭐⭐⭐⭐</span>
            <span className="text-gray-600 ml-2">4.5</span>
            <span className="text-gray-500 text-xs md:text-sm ml-2">(12K sold)</span>
          </div>

          <div className="space-y-2 mb-6 text-sm md:text-base">
            <p>
              <span className="font-medium">Stock:</span> 24 left
            </p>
            <p>
              <span className="font-medium">Warranty:</span> (N/A)
            </p>
            <p>
              <span className="font-medium">Category:</span> Electronics
            </p>
          </div>

          <button
            onClick={addToCart}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md font-medium transition-colors w-full md:w-auto"
          >
            Add to Cart
          </button>
        </div>

        <div className="w-full md:w-1/5 mt-6 md:mt-0">
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-start mb-4">
              <div className="bg-green-100 text-green-600 rounded px-2 py-1 mr-2 text-xs font-bold">
                R
              </div>
              <div>
                <p className="text-xs text-gray-500">Supplier</p>
                <p className="font-medium text-sm md:text-base">Trading LLC</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3">
              <p className="text-xs md:text-sm">Germany, Berlin</p>

              <div className="flex items-center text-xs md:text-sm">
                <MdOutlineVerifiedUser className="text-blue-500 mr-1" />
                <span>Verified Seller</span>
              </div>

              <div className="flex items-center text-xs md:text-sm">
                <TfiWorld className="text-blue-500 mr-1" />
                <span>Worldwide Shipping</span>
              </div>

              <button className="w-full bg-white border border-blue-500 text-blue-500 py-1 rounded-md text-xs md:text-sm hover:bg-blue-50 transition-colors mt-2">
                Send Inquiry
              </button>

              <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-1 rounded-md text-xs md:text-sm transition-colors">
                Seller's profile
              </button>
            </div>

            <div className="flex items-center justify-center mt-4 text-xs md:text-sm text-blue-500 cursor-pointer">
              <FaHeart className="mr-1" />
              <span>Save for later</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:w-[90%] max-w-[1000px] bg-white mx-auto rounded-lg mt-6 p-4 md:p-6 shadow-lg">
        <div className="flex border-b border-gray-200 overflow-x-auto">
          <button
            className={`px-4 py-2 whitespace-nowrap ${activeTab === "description" ? "text-blue-600 border-b-2 border-blue-600" : "hover:text-blue-600"}`}
            onClick={() => setActiveTab("description")}
          >
            Description
          </button>
          <button
            className={`px-4 py-2 whitespace-nowrap ${activeTab === "reviews" ? "text-blue-600 border-b-2 border-blue-600" : "hover:text-blue-600"}`}
            onClick={() => setActiveTab("reviews")}
          >
            Reviews
          </button>
          <button
            className={`px-4 py-2 whitespace-nowrap ${activeTab === "shipping" ? "text-blue-600 border-b-2 border-blue-600" : "hover:text-blue-600"}`}
            onClick={() => setActiveTab("shipping")}
          >
            Shipping
          </button>
          <button
            className={`px-4 py-2 whitespace-nowrap ${activeTab === "aboutSeller" ? "text-blue-600 border-b-2 border-blue-600" : "hover:text-blue-600"}`}
            onClick={() => setActiveTab("aboutSeller")}
          >
            About Seller
          </button>
        </div>

        <div className="mt-6">
          {activeTab === "description" && (
            <div>
              <p className="text-gray-700">
                A powerful 5G smartphone with 8GB RAM and 128GB storage,
                featuring a 64MP camera and 5000mAh battery.
              </p>
              <div className="mt-6">
                <h3 className="font-bold text-lg mb-4">You may like</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-4">
                  {[
                    "Men Blazers Sets Elegant Formal",
                    "Men Shirt Sleeve Polo Contrast",
                    "Apple Watch Series Space Gray",
                    "Basketball Crew Socks Long Stuff",
                    "New Summer Men's Castrol T-Shirts"
                  ].map((item, index) => (
                    <div key={index} className="border p-2 rounded-lg">
                      <p className="text-xs md:text-sm font-medium truncate">{item}</p>
                      <p className="text-xs text-gray-500">$7.00 - $99.50</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {activeTab === "reviews" && (
            <div>
              <h3 className="font-bold text-lg mb-4">Customer Reviews</h3>
              <p>No reviews yet. Be the first to review this product!</p>
            </div>
          )}
          {activeTab === "shipping" && (
            <div>
              <h3 className="font-bold text-lg mb-4">Shipping Information</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Worldwide shipping available</li>
                <li>Estimated delivery time: 5-7 business days</li>
                <li>Free shipping on orders over $50</li>
                <li>Tracking number provided for all orders</li>
              </ul>
            </div>
          )}
          {activeTab === "aboutSeller" && (
            <div>
              <h3 className="font-bold text-lg mb-4">About Seller</h3>
              <div className="flex items-start mb-4">
                <div className="bg-green-100 text-green-600 rounded px-2 py-1 mr-2 text-xs font-bold">
                  R
                </div>
                <div>
                  <p className="text-sm text-gray-500">Supplier</p>
                  <p className="font-medium">Trading LLC</p>
                </div>
              </div>
              <p className="text-sm mb-2">Germany, Berlin</p>
              <div className="flex items-center text-sm mb-2">
                <MdOutlineVerifiedUser className="text-blue-500 mr-1" />
                <span>Verified Seller</span>
              </div>
              <div className="flex items-center text-sm">
                <TfiWorld className="text-blue-500 mr-1" />
                <span>Worldwide Shipping</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 md:px-0">
        <p className="font-bold text-lg md:text-xl mt-10 ml-0 md:ml-8">Related Products</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6 mx-auto max-w-[1200px]">
          {products.length > 0 ? (
            products
              .filter((specific) => specific.category === product?.category)
              .map((item) => (
                <div
                  key={item._id}
                  className="w-full max-w-xs mx-auto bg-white shadow-md hover:shadow-lg rounded-xl transition-shadow"
                >
                  <img
                    src={item?.image}
                    className="w-full h-48 md:h-60 object-contain mx-auto p-4"
                    alt={item.name}
                  />
                  <div className="p-4 space-y-1">
                    <p className="font-bold truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      Category: {item.category}
                    </p>
                    <p className="font-bold text-blue-500">
                      Rs.{item.price} ⭐⭐⭐⭐⭐{" "}
                      <span className="text-xs text-yellow-500">4.5</span>
                    </p>
                    <p className="text-xs md:text-sm text-gray-600 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="mt-2 flex justify-between items-center">
                      <button
                        className="text-blue-600 hover:text-blue-800 text-xs md:text-sm"
                        onClick={() => {
                          getSpecificProduct(item._id);
                          navigate(`/detail/${item._id}`);
                        }}
                      >
                        View Details
                      </button>
                      <button className="text-gray-400 hover:text-red-500">
                        <FaRegHeart className="text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
          ) : (
            <p className="col-span-full text-center mt-5">
              Data is Fetching Please wait!
            </p>
          )}
        </ul>
      </div>

      <div className="bg-blue-500 text-white flex flex-col md:flex-row justify-between items-center px-6 py-4 rounded-lg mt-10 mx-4 md:mx-auto max-w-4xl">
        <div className="mb-4 md:mb-0">
          <h2 className="text-lg font-bold">
            Super discount on more than 100 USD
          </h2>
          <p className="text-sm text-white/80">
            Have you ever finally just write dummy info
          </p>
        </div>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md w-full md:w-auto">
          Shop now
        </button>
      </div>

      <Footer />
    </div>
  );
}