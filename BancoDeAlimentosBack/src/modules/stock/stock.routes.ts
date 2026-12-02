
import mongoose, { Schema, Document, Types } from "mongoose";

export interface IStock extends Document<Types.ObjectId> {
  donationId: Types.ObjectId;
  product: string;
  quantityReceived: number;
  quantityAvailable: number;
  expirationDate: Date;
}

const StockSchema = new Schema<IStock>(
  {
    donationId: {
      type: Schema.Types.ObjectId,
      ref: "Donation",
      required: true,
      unique: true
    },

    product: {
      type: String,
      required: true,
      trim: true
    },

    quantityReceived: {
      type: Number,
      required: true,
      min: 0
    },

    quantityAvailable: {
      type: Number,
      required: true,
      min: 0
    },

    expirationDate: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true,
    collection: "stock"
  }
);

export const StockModel = mongoose.model<IStock>(
  "Stock",
  StockSchema
);
