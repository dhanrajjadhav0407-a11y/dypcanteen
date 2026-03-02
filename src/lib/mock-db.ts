import { Order, OrderStatus } from "./types";

// In-memory global store to survive between server actions (demo only)
const globalStore = global as unknown as {
  orders: Order[];
};

if (!globalStore.orders) {
  globalStore.orders = [];
}

export const MockDB = {
  getOrders: () => [...globalStore.orders].sort((a, b) => 
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ),
  
  getOrder: (id: string) => globalStore.orders.find(o => o.id === id),
  
  createOrder: (order: Omit<Order, 'id'>) => {
    const newOrder: Order = {
      ...order,
      id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
    };
    globalStore.orders.push(newOrder);
    return newOrder;
  },
  
  updateOrderStatus: (id: string, status: OrderStatus) => {
    const order = globalStore.orders.find(o => o.id === id);
    if (order) {
      order.status = status;
      order.updatedAt = new Date().toISOString();
      return order;
    }
    return null;
  },
  
  deleteOrder: (id: string) => {
    const index = globalStore.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      globalStore.orders.splice(index, 1);
      return true;
    }
    return false;
  }
};
