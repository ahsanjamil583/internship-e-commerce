import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300">
      <Navbar />

      <main className="max-w-4xl mx-auto p-8 sm:p-12">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-12 tracking-wide drop-shadow-md">
          Contact Me
        </h1>

        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8 max-w-3xl mx-auto animate-fade-in">
          <p className="text-gray-800 text-lg leading-relaxed">
            I’m always excited to connect! Whether you have a question, want to
            collaborate, or just want to say hello, feel free to reach out.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-indigo-700 mb-4 tracking-wide">
              Contact Details
            </h2>
            <ul className="space-y-4 text-gray-700 text-lg">
              <li>
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:your.email@example.com"
                  className="text-indigo-600 hover:underline"
                >
                  your.email@example.com
                </a>
              </li>
              <li>
                <strong>Phone:</strong> +1 (555) 123-4567
              </li>
              <li>
                <strong>LinkedIn:</strong>{" "}
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  linkedin.com/in/yourprofile
                </a>
              </li>
              <li>
                <strong>GitHub:</strong>{" "}
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  github.com/yourusername
                </a>
              </li>
            </ul>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease forwards;
        }
      `}</style>
      <Footer/>
    </div>
  );
}
