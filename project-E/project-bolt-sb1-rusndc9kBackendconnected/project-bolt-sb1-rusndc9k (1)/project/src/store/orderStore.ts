import { create } from 'zustand';
import { api } from '../utils/api';

interface Order {
  _id: string;
  customer: {
    name: string;
  };
  items: {
    title: string;
  }[];
  status: string;
  total: number;
  createdAt: string;
}

interface OrderState {
  orders: Order[];
  fetchSellerOrders: () => Promise<void>;
  updateOrderStatus: (orderId: string, status: string) => Promise<void>;
}

export const useOrderStore = create<OrderState>()(
  (set, get) => ({
    orders: [],
    fetchSellerOrders: async () => {
      const response = await api.getSellerOrders();
      if (response.success && response.data) {
        set({ orders: response.data });
      }
    },
    updateOrderStatus: async (orderId, status) => {
      const response = await api.updateOrderStatus(orderId, status);
      if (response.success) {
        get().fetchSellerOrders();
      }
    },
  })
);
