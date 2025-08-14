import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';

export default function AddProduct() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        price: "",
        description: "",
        size: "",
        image: "",
        location: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    const addProduct = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        
        try {
            const response = await axios.post(`http://localhost:4009/products`, {
                ...formData,
                price: Number(formData.price) || 0
            });
            
            console.log(response.data);
            setFormData({
                name: "",
                category: "",
                price: "",
                description: "",
                size: "",
                image: "",
                location: ""
            });
            
            navigate('/list-items');
        } catch (error) {
            console.error("Error:", error);
            setError(error.response?.data?.message || "Failed to add product");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            
            <div className="flex flex-1">
                <div className="hidden lg:block w-64 bg-gray-100 border-r p-5">
                    <div className="space-y-5 sticky top-20">
                        <button
                            onClick={() => navigate("/add-product")}
                            className='w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded'
                        >
                            Add Items
                        </button>
                        <button
                            onClick={() => navigate("/list-items")}
                            className='w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded'
                        >
                            List Items
                        </button>
                        <button
                            onClick={() => navigate("/order-details")}
                            className='w-full px-4 py-2 bg-white text-black hover:bg-blue-600 hover:text-white border border-black hover:border-blue-600 rounded'
                        >
                            Orders
                        </button>
                    </div>
                </div>

                <div className="flex-1 p-4 lg:p-8">
                    <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
                    
                    {error && (
                        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded">
                            {error}
                        </div>
                    )}

                    <form onSubmit={addProduct} className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-2 font-medium">Name *</label>
                                    <input
                                        className="w-full h-12 rounded-lg bg-white border-2 border-gray-300 p-3"
                                        name="name"
                                        type="text"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block mb-2 font-medium">Category *</label>
                                    <input
                                        className="w-full h-12 rounded-lg bg-white border-2 border-gray-300 p-3"
                                        name="category"
                                        type="text"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block mb-2 font-medium">Price *</label>
                                    <input
                                        className="w-full h-12 rounded-lg bg-white border-2 border-gray-300 p-3"
                                        name="price"
                                        type="text"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-2 font-medium">Description</label>
                                    <textarea
                                        className="w-full h-24 rounded-lg bg-white border-2 border-gray-300 p-3"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div>
                                    <label className="block mb-2 font-medium">Size</label>
                                    <input
                                        className="w-full h-12 rounded-lg bg-white border-2 border-gray-300 p-3"
                                        name="size"
                                        type="text"
                                        value={formData.size}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-6 space-y-4">
                            <div>
                                <label className="block mb-2 font-medium">Image URL *</label>
                                <input
                                    className="w-full h-12 rounded-lg bg-white border-2 border-gray-300 p-3"
                                    name="image"
                                    type="text"
                                    value={formData.image}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block mb-2 font-medium">Location</label>
                                <input
                                    className="w-full h-12 rounded-lg bg-white border-2 border-gray-300 p-3"
                                    name="location"
                                    type="text"
                                    value={formData.location}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>
                        
                        <div className="mt-8">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400"
                            >
                                {isSubmitting ? 'Adding...' : 'Add Item'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
}