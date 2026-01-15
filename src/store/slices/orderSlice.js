// src/store/slices/orderSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [
    {
      id: 1,
      productId: 1,
      productName: 'Wireless Headphones',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      quantity: 1,
      totalPrice: 199.99,
      status: 'pending',
      date: '2024-01-15',
    },
    {
      id: 2,
      productId: 2,
      productName: 'Running Shoes',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      quantity: 2,
      totalPrice: 179.98,
      status: 'completed',
      date: '2024-01-14',
    },
  ],
  loading: false,
  error: null,
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, action) => {
      state.orders.push(action.payload);
    },
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.orders.find(o => o.id === id);
      if (order) {
        order.status = status;
      }
    },
    deleteOrder: (state, action) => {
      state.orders = state.orders.filter(o => o.id !== action.payload);
    },
  },
});

export const { addOrder, updateOrderStatus, deleteOrder } = orderSlice.actions;
export default orderSlice.reducer;