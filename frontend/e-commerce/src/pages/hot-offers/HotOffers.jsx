import React, { useContext } from "react";
import Navbar from "../../components/navbar/Navbar";
import { ECommerceContext } from "../../context/Context";
import { FaRegHeart } from "react-icons/fa";
import Footer from "../../components/footer/Footer";
import { useNavigate } from "react-router-dom";
import { IoIosArrowForward } from "react-icons/io";


export default function HotOffers() {
  const { products, getSpecificProduct } = useContext(ECommerceContext);
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100">
      <Navbar />
       <div>
              <p className="flex flex-wrap ml-5 text-sm text-gray-500 gap-1">
                Home <IoIosArrowForward className="mt-[5px]" /> Clothings{" "}
                <IoIosArrowForward className="mt-[5px]" /> Men's Wear{" "}
                <IoIosArrowForward className="mt-[5px]" /> Summer Clothing
              </p>
            </div>
      <div>
        <h1 className="underline mt-10 font-bold text-center">Hot Offers</h1>
        <div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-5">
            {products.length > 0 ? (
              products
                .filter((specific) => specific.price > 2500)
                .map((item) => (
                  <div
                    key={item._id}
                    className="w-60 h-[420px] mt-10 mx-auto bg-white shadow-xl shadow-gray-300 rounded-xl"
                  >
                    <img
                      src={item?.image}
                      className="w-60 h-60 mx-auto rounded-lg"
                    />
                    <div className="ml-3 space-y-1">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Category: {item.category}
                      </p>
                      <p className="text-sm text-red-500 font-bold">
                        20% OFF
                      </p>
                      <p className="font-bold text-blue-500">
                        Rs.${item.price} ⭐⭐⭐⭐⭐{" "}
                        <span className="text-sm text-yellow-500">4.5</span>
                      </p>
                      <p className="font-semibold">
                        {item.description.split(" ").slice(0, 3).join(" ")}
                        {item.description.split(" ").length > 3 && "..."}
                      </p>
                      <div className="mt-2 flex justify-between">
                        <a className="cursor-pointer mt-2 hover:underline" onClick={() => {getSpecificProduct(item._id); navigate(`/detail/${item._id}`)}}>
                          View Details
                        </a>
                        <FaRegHeart className="text-xl mt-3 mr-3" />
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
      </div>
      <Footer/>
    </div>
  );
}
