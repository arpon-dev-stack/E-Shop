// src/pages/ProductDetail.js
import React from 'react';
import { useParams } from 'react-router';
import { useSelector } from 'react-redux';

const ProductDetail = () => {
  const { id } = useParams();
  const { products } = useSelector((state) => state.products);
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-center text-gray-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2 p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto rounded-lg"
            />
          </div>
          <div className="md:w-1/2 p-8">
            <div className="mb-4">
              <span className={`px-3 py-1 rounded-full text-sm ${
                product.status === 'approved' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {product.status}
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {product.name}
            </h1>
            
            <p className="text-gray-600 mb-6">
              {product.description}
            </p>
            
            <div className="mb-6">
              <span className="text-4xl font-bold text-blue-600">
                ${product.price.toFixed(2)}
              </span>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <span className="text-gray-700 font-medium w-32">Category:</span>
                <span className="text-gray-600">{product.category}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium w-32">Availability:</span>
                <span className={`font-medium ${
                  product.stock > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {product.stock > 0 ? `In Stock (${product.stock} items)` : 'Out of Stock'}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium w-32">Seller ID:</span>
                <span className="text-gray-600">{product.sellerId}</span>
              </div>
            </div>
            
            <div className="flex space-x-4">
              <button className="flex-1 bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600">
                Add to Cart
              </button>
              <button className="flex-1 border border-blue-500 text-blue-500 py-3 px-6 rounded-lg hover:bg-blue-50">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;