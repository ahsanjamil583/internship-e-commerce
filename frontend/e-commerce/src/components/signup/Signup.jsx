import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSignupFoumOnSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post(`http://localhost:4009/users/signup`, {
        name,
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
      <div className="h-screen flex justify-center items-center bg-white">
        <div className="w-96 shadow-xl shadow-gray-400 hover:shadow-2xl hover:shadow-gray-500 bg-gray-100 rounded-xl">
          <form
            onSubmit={handleSignupFoumOnSubmit}
            className="p-6 flex flex-col justify-center items-center gap-5"
          >
            <h1 className="text-center font-semibold text-xl">Sign Up</h1>

            <input
              className="w-72 h-10 p-2 rounded text-black bg-white border border-black"
              type="text"
              placeholder="Name..."
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              className="w-72 h-10 p-2 rounded text-black bg-white border border-black"
              type="email"
              placeholder="Email..."
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className="w-72 h-10 p-2 rounded text-black bg-white border border-black"
              type="password"
              placeholder="Password..."
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-red-600 text-center">{error}</p>}

            <button className="text-white bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600">
              Submit
            </button>

            <p className="cursor-pointer">
              Here you can!{" "}
              <a
                onClick={() => navigate("/login")}
                className="text-blue-500 underline"
              >
                Login
              </a>
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
