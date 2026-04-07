import mongoose, { Schema, model } from 'mongoose';

export interface ProductDocument {
  restaurantId: string;
  name: string;
  price: number;
  description: string;
  isAvailable: boolean;
}

const productSchema = new Schema<ProductDocument>(
  {
    restaurantId: { type: String, required: true, index: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const ProductModel = (mongoose.models.Product as mongoose.Model<ProductDocument>) ?? model<ProductDocument>('Product', productSchema);