import React, { useContext } from 'react';
import { ECommerceContext } from '../../context/Context';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';

export default function OrderDetails() {
  const { 
    quantity, 
    setQuantity, 
    removeFromCart, 
    handleIncreaseQuantiy, 
    handleDeceraseQuantiy, 
    totalPrice 
  } = useContext(ECommerceContext);
  
  const navigate = useNavigate();
  const cart = JSON.parse(localStorage.getItem("cartItem")) || [];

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
          <h1 className="text-2xl lg:text-3xl font-semibold mb-6 text-center">
            My Cart <span className="text-gray-500">({cart.length} items)</span>
          </h1>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 space-y-4">
              {cart.length > 0 ? (
                cart.map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row items-center gap-4 bg-white rounded-lg shadow-md p-4 w-full"
                  >
                    <img
                      className="w-20 h-20 sm:w-28 sm:h-28 object-contain"
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="flex-1 w-full">
                      <h2 className="text-lg font-semibold">{item.name}</h2>
                      <p className="text-green-600 font-bold text-lg sm:text-xl mt-1">
                        Rs.{item.price * (quantity[item._id] || 1)}
                      </p>

                      <div className="flex items-center gap-3 mt-3 sm:mt-4">
                        <span className="text-gray-700 text-sm sm:text-base">Quantity: </span>
                        <div className="flex items-center border rounded-lg overflow-hidden">
                          <button
                            className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                            onClick={() => handleDeceraseQuantiy(item._id)}
                          >
                            -
                          </button>
                          <span className="px-3 sm:px-4 py-1">
                            {quantity[item._id] || 1}
                          </span>
                          <button
                            className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                            onClick={() => handleIncreaseQuantiy(item._id)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-3 sm:mt-4">
                        <button
                          className="bg-red-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-lg hover:bg-red-600 transition text-sm sm:text-base"
                          onClick={() => removeFromCart(item._id)}
                        >
                          Remove
                        </button>
                        <button className="bg-yellow-400 text-black px-3 py-1 sm:px-4 sm:py-2 rounded-lg hover:bg-yellow-500 transition text-sm sm:text-base">
                          Save for later
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-white rounded-lg shadow">
                  <p className="text-gray-500 text-lg">Your cart is empty 🛒</p>
                  <button
                    onClick={() => navigate('/list-items')}
                    className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Browse Products
                  </button>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="lg:sticky lg:top-20 h-fit w-full lg:w-80 flex flex-col gap-4">
                <div className="bg-white p-4 rounded-lg shadow">
                  <p className="mb-2 font-medium">Have a coupon?</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add coupon"
                      className="flex-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button className="bg-gray-200 hover:bg-gray-300 px-3 rounded-lg">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="text-lg font-bold mb-4">Order Summary</h3>
                  <div className="flex justify-between mb-2">
                    <span>Subtotal</span>
                    <span>Rs.{totalPrice}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Discount</span>
                    <span>-Rs.1.00</span>
                  </div>
                  <div className="flex justify-between mb-4">
                    <span>Tax</span>
                    <span>Rs.1.30</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-4 mb-4">
                    <span>Total</span>
                    <span>Rs.{totalPrice}</span>
                  </div>
                  <button 
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium transition"
                    onClick={() => navigate('/checkout')}
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}