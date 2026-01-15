// src/components/common/ProductCard.js
import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({ product, showActions = false, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm mt-1">{product.category}</p>
          </div>
          <span className={`px-2 py-1 text-xs rounded-full ${
            product.status === 'approved' 
              ? 'bg-green-100 text-green-800' 
              : product.status === 'pending' 
              ? 'bg-yellow-100 text-yellow-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {product.status}
          </span>
        </div>
        
        <p className="text-gray-600 mt-2 text-sm line-clamp-2">
          {product.description}
        </p>
        
        <div className="mt-4 flex justify-between items-center">
          <span className="text-xl font-bold text-blue-600">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-gray-500 text-sm">
            Stock: {product.stock}
          </span>
        </div>
        
        <div className="mt-4 flex justify-between">
          <Link
            to={`/product/${product.id}`}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            View Details
          </Link>
          
          {showActions && (
            <div className="space-x-2">
              <button
                onClick={() => onEdit(product)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(product.id)}
                className="text-red-600 hover:text-red-800 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;