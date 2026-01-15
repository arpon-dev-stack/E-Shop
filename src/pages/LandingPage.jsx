// src/pages/LandingPage.js
import React from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/common/ProductCard';

const LandingPage = () => {
    const { products } = useSelector((state) => state.products);

    return (
        <div className="max-w-7xl mx-auto px-4 bg-amber-100">
            {/* Hero Section */}
            <div className="text-center py-12">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    Welcome to E-Shop
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                    Discover amazing products at great prices
                </p>
                <div className="flex justify-center space-x-4">
                    <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600">
                        Shop Now
                    </button>
                    <button className="border border-blue-500 text-blue-500 px-6 py-3 rounded-lg hover:bg-blue-50">
                        Learn More
                    </button>
                </div>
            </div>

            {/* Featured Products */}
            <div className="pb-4 flex lg:flex-row lg:justify-center flex-col gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Products</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                        {products.slice(0, 4).map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
                {/* All Products */}
                <div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-6">All Products</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>

            </div>

        </div>
    );
};

export default LandingPage;
