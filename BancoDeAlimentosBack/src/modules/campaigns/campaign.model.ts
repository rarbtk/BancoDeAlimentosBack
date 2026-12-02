
import mongoose, { Schema, Document, Types } from "mongoose";

export type CampaignStatus = "planned" | "active" | "closed";

export interface ICampaign extends Document<Types.ObjectId> {
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  status: CampaignStatus;
}

const CampaignSchema = new Schema<ICampaign>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["planned", "active", "closed"],
      default: "planned",
      required: true
    }
  },
  {
    timestamps: true,
    collection: "campaigns"
  }
);

export const CampaignModel = mongoose.model<ICampaign>(
  "Campaign",
  CampaignSchema
);
