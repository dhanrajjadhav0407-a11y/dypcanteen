'use server';

import { MockDB } from "@/lib/mock-db";
import { Order, OrderStatus } from "@/lib/types";
import { revalidatePath } from "next/cache";

export async function placeOrder(orderData: Omit<Order, 'id'>) {
  const order = MockDB.createOrder(orderData);
  revalidatePath('/admin/dashboard');
  revalidatePath('/tracking');
  return order;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const order = MockDB.updateOrderStatus(id, status);
  revalidatePath('/admin/dashboard');
  revalidatePath('/tracking');
  return order;
}

export async function deleteOrder(id: string) {
  MockDB.deleteOrder(id);
  revalidatePath('/admin/dashboard');
  return true;
}

export async function getLiveOrders() {
  return MockDB.getOrders();
}
