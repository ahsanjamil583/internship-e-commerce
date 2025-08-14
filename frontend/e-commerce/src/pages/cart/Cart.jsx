import React, { useContext } from "react";
import Navbar from "../../components/navbar/Navbar";
import { ECommerceContext } from "../../context/Context";
import Footer from "../../components/footer/Footer";

export default function Cart() {
  const {
    removeFromCart,
    quantity,
    handleIncreaseQuantiy,
    handleDeceraseQuantiy,
    totalPrice,
  } = useContext(ECommerceContext);
  let cart = JSON.parse(localStorage.getItem("cartItem"));
  console.log(cart)


  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-semibold mb-6">
          My Cart <span className="text-gray-500">({cart?.length} items)</span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 space-y-6">
            {cart.length > 0 ? (
              cart.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row items-center sm:items-start gap-4 bg-white rounded-lg shadow-md p-4"
                >
                  <img
                    className="w-28 h-28 object-contain"
                    src={item.image}
                  />

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{item?.name}</h2>
                    <p className="text-green-600 font-bold text-xl mt-1">
                      Rs.{(item.price) * (quantity[item._id] || 1)}
                    </p>

                    <div className="flex items-center gap-3 mt-4">
                      <span className="text-gray-700 font-medium">
                        Quantity:{" "}
                      </span>
                      <div className="flex items-center border rounded-lg overflow-hidden">
                        <button
                          className="px-3 py-1 bg-gray-200 hover:bg-gray-300"
                          onClick={() => handleDeceraseQuantiy(item._id)}
                          disabled={quantity === 1}
                        >
                          -
                        </button>
                        <span className="px-4 py-1">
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

                    <div className="flex gap-3 mt-5">
                      <button
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                        onClick={() => removeFromCart(item._id)}
                      >
                        Remove
                      </button>
                      <button className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 transition">
                        Save for later
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 text-lg">
                Your cart is empty 🛒
              </p>
            )}
          </div>

          <div className="w-full lg:w-80 flex flex-col gap-4">
            <div className="bg-white p-4 rounded-lg shadow">
              <p className="mb-2 font-medium">Have a coupon?</p>
              <input
                type="text"
                placeholder="Add coupon"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="text-lg font-bold mb-4">Summary</h3>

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

              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium">
                Checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
