// src/store/slices/productSlice.js
import { createSlice } from '@reduxjs/toolkit';
import headphone from '../../assets/headphone.webp';
import shoes from '../../assets/shoes.webp'

const initialState = {
  products: [
    {
      id: 1,
      name: 'Wireless Headphones',
      description: 'Noise cancelling wireless headphones',
      price: 199.99,
      category: 'Electronics',
      stock: 45,
      sellerId: 'seller1',
      status: 'approved',
      image: headphone,
    },
    {
      id: 2,
      name: 'Running Shoes',
      description: 'Professional running shoes',
      price: 89.99,
      category: 'Sports',
      stock: 120,
      sellerId: 'seller2',
      status: 'pending',
      image: shoes,
    },
  ],
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.products.push(action.payload);
    },
    updateProduct: (state, action) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = { ...state.products[index], ...action.payload };
      }
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
    updateProductStatus: (state, action) => {
      const { id, status } = action.payload;
      const product = state.products.find(p => p.id === id);
      if (product) {
        product.status = status;
      }
    },
  },
});

export const { addProduct, updateProduct, deleteProduct, updateProductStatus } = productSlice.actions;
export default productSlice.reducer;