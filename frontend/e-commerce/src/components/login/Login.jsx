import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLoginFoumOnSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post(`http://localhost:4009/users/login`, {
        email,
        password,
      });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      navigate("/");
    } catch (error) {
      console.log(error);
    } 
  }

  return (
    <>
      <Navbar />
      <div className="h-screen flex  justify-center items-center bg-white">
        <div className="w-96 h-96 shadow-xl shadow-gray-400 hover:shadow-2xl hover:shadow-gray-500 bg-gray-100  mx-auto rounded-xl">
          <form
            onSubmit={handleLoginFoumOnSubmit}
            className="h-full flex flex-col justify-center items-center"
          >
            <div>
              <h1 className="mt-[-40px] font-semibold">Login</h1>
            </div>
            <div className=" text-center">
              <input
                className="w-72 mt-14 h-10 p-2 rounded text-black bg-white border-[1px] border-black"
                type="email"
                placeholder="Email..."
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mt-8 text-center">
              <input
                className="w-72 h-10 p-2 rounded text-black bg-white border-[1px] border-black"
                type="password"
                placeholder="Password..."
                required
                alue={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error != "" ? (
              <p className="text-red-600 text-center">{error}</p>
            ) : null}
            <button className="text-white bg-blue-500 mt-5">Submit</button>
            <p className="mt-5 cursor-pointer">
              Here you can! <a onClick={() => navigate("/signup")}>Sign Up</a>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
