
import mongoose, { Schema, Document, Types } from "mongoose";

// Roles permitidos
export type UserRole = "admin" | "collaborator";

// Interfaz del usuario
export interface IUser extends Document<Types.ObjectId> {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  active: boolean;
}

// Esquema de MongoDB
const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "El correo electrónico no es válido"
      ]
    },

    password: {
      type: String,
      required: true,
      select: false
    },

    role: {
      type: String,
      enum: ["admin", "collaborator"],
      default: "collaborator",
      required: true
    },

    active: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true,
    collection: "users"
  }
);

export const UserModel = mongoose.model<IUser>(
  "User",
  UserSchema
);
