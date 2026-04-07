import mongoose, { Schema, model } from 'mongoose';
import type { OrderStatus, PaymentMethod, PaymentStatus } from '../data/store.js';

const orderItemSchema = new Schema(
  {
    productId: { type: String, required: true },
    quantity: { type: Number, required: true }
  },
  { _id: false }
);

export interface OrderDocument {
  customerId: string;
  restaurantId: string;
  deliveryPartnerId?: string;
  items: Array<{ productId: string; quantity: number }>;
  subtotal: number;
  deliveryFee: number;
  commissionAmount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
}

const orderSchema = new Schema<OrderDocument>(
  {
    customerId: { type: String, required: true, index: true },
    restaurantId: { type: String, required: true, index: true },
    deliveryPartnerId: { type: String },
    items: { type: [orderItemSchema], required: true },
    subtotal: { type: Number, required: true },
    deliveryFee: { type: Number, required: true },
    commissionAmount: { type: Number, required: true },
    total: { type: Number, required: true },
    paymentMethod: { type: String, required: true, enum: ['cod', 'online'] },
    paymentStatus: { type: String, required: true, enum: ['pending', 'paid', 'failed', 'refunded'] },
    status: {
      type: String,
      required: true,
      enum: ['placed', 'accepted', 'rejected', 'preparing', 'ready', 'picked', 'delivered', 'cancelled']
    }
  },
  { timestamps: true }
);

export const OrderModel = (mongoose.models.Order as mongoose.Model<OrderDocument>) ?? model<OrderDocument>('Order', orderSchema);