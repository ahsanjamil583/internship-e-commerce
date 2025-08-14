import React from "react";
import Navbar from "../../components/navbar/Navbar";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/footer/Footer";
import { useContext } from "react";
import { ECommerceContext } from "../../context/Context";
import { FaRegHeart } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";

export default function Home() {
  const navigate = useNavigate();
  const { products, getSpecificProduct, search, filteredProductsBySearch } = useContext(ECommerceContext);
  const productsToShow = search.trim() !== "" ? filteredProductsBySearch : products;

  return (
    <div className="bg-gray-100">
      <Navbar />

      <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-16 mt-6 w-full md:w-[1200px] md:h-[500px] mx-auto rounded-xl shadow-lg shadow-gray-400 p-4">
        <ul className="space-y-3 text-center md:text-left">
          <li>AutoMobiles</li>
          <li>Clothes and Wear</li>
          <li>Home interiors</li>
          <li>Computer and tech</li>
          <li>Tools, equipments</li>
          <li>Sports and outdoor</li>
          <li>Animal and pets</li>
          <li>Machinery tools</li>
          <li>More category</li>
        </ul>

        <img
          className="w-full md:w-[570px] object-contain"
          src="https://ik.imagekit.io/ahsan45/Media/HANDBAGS%20(4).png?updatedAt=1754568568203"
          alt=""
        />

        <div className="space-y-3">
          <div className="w-full md:w-48 h-40 bg-blue-200 flex flex-col items-center justify-center text-center p-2 rounded-lg">
            <p>Hi user, let's get started</p>
            <div className="gap-2 mt-2 space-y-2">
              <div>
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded h-10 w-24"
                  onClick={() => navigate("/signup")}
                >
                  Join Now
                </button>
              </div>
              <div>
                <button
                  className="bg-white text-blue-500 px-2 py-1 rounded h-10 w-20"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </div>
            </div>
          </div>
          <div className="w-full md:w-48 h-24 rounded-lg bg-orange-500 flex items-center justify-center text-center p-2">
            <p>Get US $10 off with a new supplier</p>
          </div>
          <div className="w-full md:w-48 rounded-lg h-20 bg-blue-500 text-white flex items-center justify-center text-center p-2">
            <p>Send quotes with supplier preferences</p>
          </div>
        </div>
      </div>

      <div>
        <h1 className="ml-4 md:ml-10 mt-10 font-bold">Recommended Items</h1>
        <div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {productsToShow.length > 0 ? (
              productsToShow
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
                      <p className="font-bold text-blue-500">
                        Rs.${item.price} ⭐⭐⭐⭐⭐{" "}
                        <span className="text-sm text-yellow-500">4.5</span>
                      </p>
                      <p className="font-semibold">
                        {item.description.split(" ").slice(0, 3).join(" ")}
                        {item.description.split(" ").length > 3 && "..."}
                      </p>
                      <div className="mt-2 flex justify-between">
                        <a
                          className="cursor-pointer mt-2 hover:underline"
                          onClick={() => {
                            getSpecificProduct(item._id);
                            navigate(`/detail/${item._id}`);
                          }}
                        >
                          View Details
                        </a>
                        <FaRegHeart className="text-xl mt-3 mr-3 hover:text-red-600" />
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

      <div className="relative w-full md:w-[1000px] mx-auto mt-10 flex flex-col items-center">
        <img
          className="w-full md:w-[1100px] h-[300px] md:h-[500px] rounded-xl object-cover"
          src="https://ik.imagekit.io/ahsan45/Media/stocksnap-vvfxbwxlk2-65de326b12a.webp?updatedAt=1754568568389"
        />
        <form className="absolute top-1/2 md:right-5 transform -translate-y-1/2 w-11/12 md:w-72 h-auto md:h-96 bg-white rounded-lg flex flex-col items-center justify-start gap-4 py-6 px-4 shadow-lg">
          <p className="font-bold text-lg md:text-xl text-center">
            Send Quotes To Supplier
          </p>
          <input
            className="p-2 bg-white border-2 border-black rounded-lg w-full"
            type="text"
            placeholder="What items do you need?"
          />
          <textarea
            className="p-2 bg-white border-2 border-black rounded-lg w-full resize-none h-20 md:h-28"
            placeholder="Type Your details"
          ></textarea>
          <input
            className="p-2 bg-white border-2 border-black rounded-lg w-full"
            type="number"
            placeholder="Quantity"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Send inquiry
          </button>
        </form>
      </div>

      <div className="mt-10">
        <h1 className="font-semibold ml-4 md:ml-40">Our extra services</h1>
      </div>
      <div className="flex flex-wrap justify-center gap-5 mt-10">
        {[
          {
            img: "https://images.pexels.com/photos/12752500/pexels-photo-12752500.jpeg",
            text: "Source from industry hubs",
          },
          {
            img: "https://images.pexels.com/photos/12355317/pexels-photo-12355317.jpeg",
            text: "Customize your products",
          },
          {
            img: "https://media.istockphoto.com/id/859916128/photo/truck-driving-on-the-asphalt-road-in-rural-landscape-at-sunset-with-dark-clouds.jpg?b=1&s=612x612&w=0&k=20&c=VoeM9kKRfsHf7FfHsjAmlEaikdEMXgDUhoCteF_0WRM=",
            text: "Fast, reliable shipping by ocean or air",
          },
          {
            img: "https://images.pexels.com/photos/6169641/pexels-photo-6169641.jpeg",
            text: "Product monitring and inspection",
          },
        ].map((service, i) => (
          <div
            key={i}
            className="w-52 h-56 shadow-xl bg-gray-300 rounded-lg flex flex-col"
          >
            <img
              className="w-52 h-[139px] rounded-lg object-cover"
              src={service.img}
              alt=""
            />
            <p className="ml-3 font-semibold mt-2">{service.text}</p>
          </div>
        ))}
      </div>

      <p className="ml-4 md:ml-24 font-bold mt-10 text-xl">
        Suppliers by Region
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mt-5 gap-y-3">
        {[
          "Asia",
          "Europe",
          "North Americe",
          "South Americe",
          "Africa",
          "Australia",
          "Antartice",
          "Middle East",
          "Central America",
          "Caribbean",
        ].map((region, i) => (
          <p key={i} className="flex justify-center">
            <span className="text-blue-500 text-2xl mt-1">
              <IoLocationOutline />
            </span>{" "}
            <span className="text-xl mt-[2px]">{region}</span>
          </p>
        ))}
      </div>

      <div className="mt-16 space-y-3 px-4">
        <p className="font-bold text-center">Subscribe on our newsletter</p>
        <p className="text-center font-semibold">
          Get daily news on upcoming offers from many suppliers all over the
          world
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-2">
          <input
            type="email"
            placeholder="Email.."
            className="bg-white border-2 p-2 border-blue-500 rounded-lg w-full sm:w-60"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Subscribe
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
