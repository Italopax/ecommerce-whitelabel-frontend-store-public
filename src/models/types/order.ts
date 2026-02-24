import { OrderStatus } from "../enums";
import { Product } from "./product";

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  product?: Product;
};

export type Order = {
  id: string;
  createdAt: string;
  userId: string;
  status: OrderStatus;
  shippingCost: string;
  deliveryAddress: Record<string, any>;
  totalAmount?: string;
  orderItems?: OrderItem[]; 
};
