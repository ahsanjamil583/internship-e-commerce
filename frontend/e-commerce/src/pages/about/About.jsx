import React from "react";
import Navbar from "../../components/navbar/Navbar";
import { useContext } from "react";
import { ECommerceContext } from "../../context/Context";
import Footer from "../../components/footer/Footer";

export default function About() {

    const { user } = useContext(ECommerceContext);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300">
      <Navbar />

      <main className="max-w-5xl mx-auto p-8 sm:p-12">
        <h1 className="text-4xl font-extrabold text-center text-indigo-700 mb-12 tracking-wide drop-shadow-md">
          About Me
        </h1>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          <div className="flex-shrink-0 animate-fade-in">
            <img
              src={user?.image}
              alt="Profile"
              className="rounded-xl shadow-2xl object-cover w-72 h-88 transition-transform hover:scale-105 duration-300"
            />
          </div>

          <div className="space-y-8 max-w-xl text-gray-800 animate-fade-in delay-200">
            <p className="text-lg leading-relaxed tracking-wide">
              Hello! I am a passionate learner dedicated to personal and professional growth.
              I embrace challenges with curiosity and hard work, always seeking opportunities to improve.
              Communication and teamwork are core values for me, helping me achieve my goals effectively.
            </p>

            <p className="text-lg leading-relaxed tracking-wide">
              With a positive attitude and resilience, I strive to inspire and support those around me.
              I enjoy exploring new technologies, developing meaningful projects, and continuously expanding my knowledge.
            </p>

            <div className="border-t border-indigo-300 pt-6">
              <h2 className="text-2xl font-semibold text-indigo-700 mb-4 tracking-wide">
                Skills
              </h2>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>React.js & Tailwind CSS</li>
                <li>JavaScript & TypeScript</li>
                <li>Node.js & Express</li>
                <li>MongoDB & REST APIs</li>
                <li>Version Control (Git)</li>
                <li>Problem Solving & Debugging</li>
              </ul>
            </div>

            <div className="border-t border-indigo-300 pt-6">
              <h2 className="text-2xl font-semibold text-indigo-700 mb-4 tracking-wide">
                Contact Me
              </h2>
              <p>
                Email:{" "}
                <a
                  href="mailto:your.email@example.com"
                  className="text-indigo-600 hover:underline"
                >
                  ahsanjamil583@gmail.com
                </a>
              </p>
              <p>
                LinkedIn:{" "}
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  linkedin.com/in/yourprofile
                </a>
              </p>
              <p>
                GitHub:{" "}
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline"
                >
                  github.com/yourusername
                </a>
              </p>
            </div>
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
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
      <Footer/>
    </div>
  );
}
