import mongoose, { Schema, model } from 'mongoose';

export interface RestaurantDocument {
  ownerId: string;
  name: string;
  cuisine: string;
  address: string;
  commissionRate: number;
  isApproved: boolean;
}

const restaurantSchema = new Schema<RestaurantDocument>(
  {
    ownerId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    cuisine: { type: String, required: true },
    address: { type: String, required: true },
    commissionRate: { type: Number, required: true, default: 12 },
    isApproved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const RestaurantModel = (mongoose.models.Restaurant as mongoose.Model<RestaurantDocument>) ?? model<RestaurantDocument>('Restaurant', restaurantSchema);