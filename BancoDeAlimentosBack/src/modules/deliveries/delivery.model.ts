
import mongoose, { Schema, Types } from "mongoose";
import type { Document } from "mongoose";

export interface IDelivery extends Document<Types.ObjectId> {
  organizationId: Types.ObjectId;
  stockId: Types.ObjectId;
  quantity: number;
  deliveredAt: Date;
}

const DeliverySchema = new Schema<IDelivery>(
  {
    organizationId: {
      type: Schema.Types.ObjectId,
      ref: "Organization",
      required: true
    },

    stockId: {
      type: Schema.Types.ObjectId,
      ref: "Stock",
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      validate: {
        validator: (value: number) =>
          Number.isFinite(value) && value > 0,
        message: "La cantidad debe ser mayor a cero"
      }
    },

    deliveredAt: {
      type: Date,
      required: true,
      default: Date.now
    }
  },
  {
    timestamps: true,
    collection: "deliveries"
  }
);

DeliverySchema.index({
  organizationId: 1,
  deliveredAt: -1
});

DeliverySchema.index({
  stockId: 1
});

export const DeliveryModel = mongoose.model<IDelivery>(
  "Delivery",
  DeliverySchema
);
