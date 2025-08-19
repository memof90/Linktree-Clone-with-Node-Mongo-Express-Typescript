import mongoose, { Schema } from "mongoose";

export interface IUser {
  handle: string;
  name: string;
  email: string;
  password: string;
}

// Create a new type with only the 'email' and 'password' properties
export type IUserCredentials = Pick<IUser, 'email' | 'password'>;

const userSchema = new Schema({
  handle: {
    type: String,
    require: true,
    trim: true,
    lowercase: true,
    unique: true
  },
  name: {
    type: String,
    require: true,
    trim: true,
  },
  email: {
    type: String,
    require: true,
    trim: true,
    lowercase: true,
    unique: true
  },
  password: {
    type: String,
    require: true,
    trim: true,
  },
});

export const User = mongoose.model<IUser>("User", userSchema);
