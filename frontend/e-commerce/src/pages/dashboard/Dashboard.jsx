import React from 'react'
import Navbar from '../../components/navbar/Navbar'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen">
            <Navbar />
            
            <div className="lg:hidden">
                <div className="p-4">
                    <button 
                        className="p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
                        onClick={() => document.getElementById('mobile-menu').classList.toggle('hidden')}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
                
                <div id="mobile-menu" className="hidden lg:hidden bg-gray-100 p-4">
                    <div className="space-y-3">
                        <button 
                            onClick={() => navigate("/add-product")} 
                            className='block w-full text-left px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded'
                        >
                            Add Items
                        </button>
                        <button 
                            onClick={() => navigate("/list-items")} 
                            className='block w-full text-left px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded'
                        >
                            List Items
                        </button>
                        <button 
                            onClick={() => navigate("/order-details")} 
                            className='block w-full text-left px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded'
                        >
                            Orders
                        </button>
                    </div>
                </div>
            </div>

            <div className="hidden lg:flex">
                <div className="w-64 bg-gray-100 p-5 min-h-[calc(100vh-64px)]">
                    <div className="space-y-5 sticky top-20">
                        <button 
                            onClick={() => navigate("/add-product")} 
                            className='w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded transition-colors duration-200'
                        >
                            Add Items
                        </button>
                        <button 
                            onClick={() => navigate("/list-items")} 
                            className='w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded transition-colors duration-200'
                        >
                            List Items
                        </button>
                        <button 
                            onClick={() => navigate("/order-details")} 
                            className='w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded transition-colors duration-200'
                        >
                            Orders
                        </button>
                    </div>
                </div>
                
                <div className="h-auto w-px bg-gray-300 mx-4"></div>
                
                <div className="flex-1 p-6">
                    <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
                    <p className="text-gray-600">Select an option from the sidebar to get started</p>
                </div>
            </div>
        </div>
    )
}