import React, { useContext, useState } from "react";
import { ECommerceContext } from "../../context/Context";
import { FaRegHeart, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

export default function ListItems() {
  const { products } = useContext(ECommerceContext);
  const navigate = useNavigate();
  const [isDeleting, setIsDeleting] = useState(false);

  async function deleteItem(id) {
    setIsDeleting(true);
    try {
      await axios.delete(`http://localhost:4009/products/${id}`);
    } catch (error) {
      console.error("Delete error:", error);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <div className="flex flex-1">
        <div className="hidden lg:block w-64 bg-gray-100 border-r p-5">
          <div className="space-y-5 sticky top-20">
            <button
              onClick={() => navigate("/add-product")}
              className="w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded"
            >
              Add Items
            </button>
            <button
              onClick={() => navigate("/list-items")}
              className="w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded"
            >
              List Items
            </button>
            <button
              onClick={() => navigate("/order-details")}
              className="w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded"
            >
              Orders
            </button>
          </div>
        </div>

        <div className="flex-1 p-4 lg:p-8">
          <h1 className="text-2xl font-bold mb-6">All Products</h1>
          
          {products.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-500 text-lg">No products found</p>
              <button 
                onClick={() => navigate("/add-product")}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Add New Product
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((item) => (
                <div
                  key={item._id}
                  className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 sm:h-56 object-cover cursor-pointer"
                      onClick={() => navigate(`/detail/${item._id}`)}
                    />
                    <button
                      onClick={() => deleteItem(item._id)}
                      disabled={isDeleting}
                      className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                      aria-label="Delete item"
                    >
                      <FaTrash className="text-sm" />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1 truncate">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                    <p className="font-bold text-blue-600 mb-2">
                      Rs.{item.price} 
                      <span className="ml-2 text-yellow-500">⭐⭐⭐⭐⭐ (4.5)</span>
                    </p>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <a
                        onClick={() => navigate(`/detail/${item._id}`)}
                        className="text-blue-600 cursor-pointer hover:underline text-sm font-medium "
                      >
                        View Details
                      </a>
                      <p className="text-gray-500 hover:text-red-500">
                        <FaRegHeart className="text-xl" />
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}